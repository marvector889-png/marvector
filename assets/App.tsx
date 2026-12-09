import { useCallback, useEffect, useRef, useState } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { GalleryFrame, MusicTrack, PageId } from './data/studioData';
import { auth } from './lib/firebase';
import { fetchPublishedPhotos, fetchPublishedTracks } from './lib/firestoreMedia';
import { audioEngine } from './utils/audioEngine';
import { StudioHeader } from './components/StudioHeader';
import { StudioFooter } from './components/StudioFooter';
import { AudioPlayerBar } from './components/AudioPlayerBar';
import { TrackDetailModal } from './components/TrackDetailModal';
import { HomePage } from './pages/HomePage';
import { MusicPage } from './pages/MusicPage';
import { FilmPage } from './pages/FilmPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { FaqPage } from './pages/FaqPage';
import { AdminPage } from './pages/AdminPage';

const DEFAULT_PREVIEW_DURATION_SEC = 32;

const PAGE_TITLES: Record<PageId, string> = {
  home: 'وکتور — m.a.rvector | استودیو میکس، مستر، تدوین و عکاسی',
  music: 'آهنگ‌ها و مسترها — m.a.rvector | وکتور',
  film: 'فیلم‌ها و عکاسی — m.a.rvector | وکتور',
  about: 'درباره من — m.a.rvector | وکتور',
  contact: 'پشتیبانی و تماس — m.a.rvector | وکتور',
  faq: 'سوالات متداول — m.a.rvector | وکتور',
  admin: 'پنل مدیریت — m.a.rvector | وکتور',
};

function readInitialPage(): PageId {
  const hash = window.location.hash.replace('#', '') as PageId;
  if (hash in PAGE_TITLES) return hash;
  return 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(readInitialPage);
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);

  // Public media loaded from Firestore
  const [publishedTracks, setPublishedTracks] = useState<MusicTrack[]>([]);
  const [publishedPhotos, setPublishedPhotos] = useState<GalleryFrame[]>([]);
  const [loadingMedia, setLoadingMedia] = useState(true);

  // Audio playback state (supports both real uploaded audioUrl via HTML5 <audio> and Web Audio fallback)
  const audioElRef = useRef<HTMLAudioElement | null>(null);
  const [currentTrack, setCurrentTrack] = useState<MusicTrack | null>(null);
  const [selectedTrack, setSelectedTrack] = useState<MusicTrack | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(DEFAULT_PREVIEW_DURATION_SEC);
  const [volume, setVolume] = useState(0.75);

  const loadPublicMedia = useCallback(async () => {
    setLoadingMedia(true);
    try {
      const [tracks, photos] = await Promise.all([
        fetchPublishedTracks(),
        fetchPublishedPhotos(),
      ]);
      setPublishedTracks(tracks);
      setPublishedPhotos(photos);
    } catch (err) {
      console.error('Failed to load published studio media:', err);
    } finally {
      setLoadingMedia(false);
    }
  }, []);

  // Auth listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

  // Load published media once auth readiness resolves
  useEffect(() => {
    if (!authReady) return;
    void loadPublicMedia();
  }, [authReady, loadPublicMedia]);

  // Sync document title and URL hash
  useEffect(() => {
    document.title = PAGE_TITLES[activePage];
    if (window.location.hash.replace('#', '') !== activePage) {
      window.history.replaceState(null, '', `#${activePage}`);
    }
  }, [activePage]);

  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash.replace('#', '') as PageId;
      if (hash in PAGE_TITLES) setActivePage(hash);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => {
      window.removeEventListener('hashchange', onHashChange);
      audioEngine.stop();
      if (audioElRef.current) {
        audioElRef.current.pause();
        audioElRef.current.src = '';
      }
    };
  }, []);

  const stopAllAudio = useCallback(() => {
    audioEngine.stop();
    if (audioElRef.current) {
      audioElRef.current.pause();
    }
  }, []);

  const ensureHtmlAudio = useCallback(() => {
    if (!audioElRef.current) {
      const el = new Audio();
      el.preload = 'metadata';
      el.addEventListener('timeupdate', () => {
        setCurrentTime(el.currentTime || 0);
      });
      el.addEventListener('loadedmetadata', () => {
        if (Number.isFinite(el.duration) && el.duration > 0) {
          setDuration(el.duration);
        }
      });
      el.addEventListener('ended', () => {
        setIsPlaying(false);
        setCurrentTime(0);
      });
      audioElRef.current = el;
    }
    return audioElRef.current;
  }, []);

  const startTrackAudio = useCallback(
    (track: MusicTrack, fromTime: number) => {
      stopAllAudio();
      if (track.audioUrl) {
        const el = ensureHtmlAudio();
        const targetUrl = new URL(track.audioUrl, window.location.origin).href;
        if (el.src !== targetUrl) {
          el.src = track.audioUrl;
        }
        el.volume = volume;
        if (fromTime >= 0) {
          try {
            el.currentTime = fromTime;
          } catch {
            // metadata not loaded yet
          }
        }
        setDuration(track.durationSec > 0 ? track.durationSec : DEFAULT_PREVIEW_DURATION_SEC);
        void el.play().catch((err) => {
          console.error('Audio playback failed:', err);
          setIsPlaying(false);
        });
        setIsPlaying(true);
      } else {
        setDuration(DEFAULT_PREVIEW_DURATION_SEC);
        audioEngine.setVolume(volume);
        audioEngine.start(
          track.chordProgression,
          track.bpm,
          fromTime,
          DEFAULT_PREVIEW_DURATION_SEC,
          (time, ended) => {
            setCurrentTime(time);
            if (ended) setIsPlaying(false);
          }
        );
        setIsPlaying(true);
      }
    },
    [ensureHtmlAudio, stopAllAudio, volume]
  );

  const handlePlayTrack = useCallback(
    (track: MusicTrack) => {
      if (currentTrack?.id === track.id) {
        if (isPlaying) {
          stopAllAudio();
          setIsPlaying(false);
        } else {
          startTrackAudio(track, currentTime >= duration ? 0 : currentTime);
        }
      } else {
        setCurrentTrack(track);
        setCurrentTime(0);
        startTrackAudio(track, 0);
      }
    },
    [currentTrack, isPlaying, currentTime, duration, startTrackAudio, stopAllAudio]
  );

  const handleTogglePlay = useCallback(() => {
    if (!currentTrack) return;
    if (isPlaying) {
      stopAllAudio();
      setIsPlaying(false);
    } else {
      startTrackAudio(currentTrack, currentTime >= duration ? 0 : currentTime);
    }
  }, [currentTrack, isPlaying, currentTime, duration, startTrackAudio, stopAllAudio]);

  const handleSeek = useCallback(
    (time: number) => {
      setCurrentTime(time);
      if (!currentTrack) return;
      if (currentTrack.audioUrl && audioElRef.current) {
        audioElRef.current.currentTime = time;
      } else if (isPlaying) {
        startTrackAudio(currentTrack, time);
      }
    },
    [currentTrack, isPlaying, startTrackAudio]
  );

  const handleVolumeChange = useCallback((val: number) => {
    setVolume(val);
    audioEngine.setVolume(val);
    if (audioElRef.current) {
      audioElRef.current.volume = val;
    }
  }, []);

  const handleClosePlayer = useCallback(() => {
    stopAllAudio();
    if (audioElRef.current) {
      audioElRef.current.src = '';
    }
    setIsPlaying(false);
    setCurrentTrack(null);
    setCurrentTime(0);
  }, [stopAllAudio]);

  return (
    <div className="min-h-screen flex flex-col bg-dark-background text-dark-on-background font-body antialiased">
      <StudioHeader activePage={activePage} onNavigate={setActivePage} />

      {activePage === 'home' && <HomePage onNavigate={setActivePage} />}
      {activePage === 'music' && (
        <MusicPage
          tracks={publishedTracks}
          loading={loadingMedia}
          activeTrackId={currentTrack?.id ?? null}
          isPlaying={isPlaying}
          onPlayTrack={handlePlayTrack}
          onSelectTrack={setSelectedTrack}
        />
      )}
      {activePage === 'film' && <FilmPage uploadedPhotos={publishedPhotos} />}
      {activePage === 'about' && <AboutPage />}
      {activePage === 'contact' && <ContactPage onNavigate={setActivePage} />}
      {activePage === 'faq' && <FaqPage onNavigate={setActivePage} />}
      {activePage === 'admin' && (
        <AdminPage
          user={user}
          authReady={authReady}
          activeTrackId={currentTrack?.id ?? null}
          isPlaying={isPlaying}
          onPlayTrack={handlePlayTrack}
          onMediaChanged={() => void loadPublicMedia()}
        />
      )}

      <StudioFooter onNavigate={setActivePage} hasPlayerBar={Boolean(currentTrack)} />

      {currentTrack && (
        <AudioPlayerBar
          track={currentTrack}
          isPlaying={isPlaying}
          currentTime={currentTime}
          previewDuration={duration}
          volume={volume}
          onTogglePlay={handleTogglePlay}
          onSeek={handleSeek}
          onVolumeChange={handleVolumeChange}
          onClose={handleClosePlayer}
          onOpenDetail={setSelectedTrack}
        />
      )}

      <TrackDetailModal
        track={selectedTrack}
        isCurrentTrack={Boolean(selectedTrack && currentTrack?.id === selectedTrack.id)}
        isPlaying={isPlaying}
        currentTime={currentTime}
        previewDuration={duration}
        onPlayTrack={handlePlayTrack}
        onSeek={handleSeek}
        onClose={() => setSelectedTrack(null)}
      />
    </div>
  );
}
