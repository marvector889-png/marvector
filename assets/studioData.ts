export type PageId = 'home' | 'music' | 'film' | 'about' | 'contact' | 'faq' | 'admin';

export type TrackCategory = 'soundtrack' | 'single' | 'album';
export type TrackType = 'digital' | 'physical';

export interface MusicTrack {
  id: string;
  title: string;
  englishTitle: string;
  artist: string;
  category: TrackCategory;
  categoryLabel: string;
  type: TrackType;
  typeLabel: string;
  formatSpec: string;
  lufs: string;
  bpm: number;
  durationSec: number;
  durationLabel: string;
  price: number;
  popularity: number;
  releaseOrder: number;
  releaseYear: string;
  coverUrl: string;
  audioUrl?: string;
  isPublished?: boolean;
  description: string;
  deliverables: string[];
  chordProgression: number[][];
  waveform: number[];
}

export interface GalleryFrame {
  id: string;
  title: string;
  caption: string;
  src: string;
  fallbackSrc: string;
  camera: string;
  lens: string;
  exif: string;
  colorSpace: string;
}

export interface FaqItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export const TELEGRAM_URL = 'https://t.me/abdollwahab';
export const STUDIO_EMAIL = 'studio@marvector.ir';

export const STITCH_IMAGES = {
  filmPremiereHero:
    'https://lh3.googleusercontent.com/aida/ALJJyrAgAHhC-9Cf_GA_FF7ptZJktMJvFjqglnO_yHkK6OdDs-ONiXdNDngPlyivj-qsqcdyiIhSVPpwsoXyanE5sHOGdmQ1Bsgb_Qc9JbwJ9dQ5X6jUCU9Dp5WWOtENtOmPSzehM-S0wxoNP6AL7LooxMlpYsrjWpMDoJq7_vwLAiIHSJ0l34OZn6_jwPfwcb_lgZQadTMoxCi8Bgts0BKTJedsZkokXvfi-U4YP1xnQQot-XnvF43oiTvGUNFRu4k',
  filmGallery1:
    'https://lh3.googleusercontent.com/aida/ALJJyrAp_w2a00_lslrKuZ_JXHGUQ_Jl9IaxyAIRvPTCV0eT_DwIk6Lcjwqvn8c_e5tltJ5FwAyXc-0-lamcyiW9QyEmo6pVoOZ6XV4UKfkj9LHOr3AVzTlwlGZGo1IBAG_lpNIe9Rh6mpJSTS4cswKVa1ZWmckJ1NJ55k5sO-cyDNbEUZJ0U4qiflpTnqo7m7McpefX2MyCUokUwwqojh1OJX7BlsRG-CTwr8TJtY8c-0Wzn9xFOCMW6zzY2w',
  filmGallery2:
    'https://lh3.googleusercontent.com/aida/ALJJyrASml3_JF-P-OP-AOPofNmLR6buFCEAfpY7T52dkYVsBVTYIm5NcxX0aqHCQKyRLBQAXpc1Qnbl9m6cqSh1PJuBnGTzQB2MFFD5qOzXjfLy4tEjax9fpCxBzP-M39YM_Cba11QjlyP3urHKCDIcMdnbjMho1_MV1tbSTAHduDL2BFV6ALc-q0XpU7EtBMgzlIJN4w8b2aHG11kUyF9cde3s3CtAEnsCWPKh8Ev-uXhulWiQMiXPc9Kv',
  filmGallery3:
    'https://lh3.googleusercontent.com/aida/ALJJyrDleWWa7mSjEycPw8I6zL6fE3OwWlcF9-_cLdYM5E9zZ5xVAPtUyrPSCc8GvqMlFh5ySurA4hXwNvWdZSz6dzXtpaYZfBSI8fOPQMS7yOyu__ZDdDs1tn1KdgA4Oc2Cbbr1pryC-D8jbfnDJ3axI0goVMNV0Nqbeyh6sbnDaLVE5czzgqi5JxQwqCYofQFQlAs5rr7v-mBRF0mziFYVDhcrnWMPIqb8RBf4p80ZIRJDgJ2XYyvFjo6xAQ',
  aboutStudioHero:
    'https://lh3.googleusercontent.com/aida/ALJJyrAp6qTNEjQT6jVUTGWTJZ87oGNPGr-CoZxReJ8aybsd1lwa8wRxGwWAtyvFQtuhgj0xVgOS4OsHxpzmmSGGtr9Wnjs9-kQRpaay_YOYCT1KCVAKod-k-1q9bVtgbb1TaT3WqR9t4uHEbR22qkpQ-tKYBsS66xT6wkKoAg6zv0BOMx-_BVpmrRNtB8deYX3lByLKPEtOphNIJO43VFWg3as9dJ2yzZ01LRmSCRsvBS9HsbMgQK-UcE7LMe_TgQ',
};

export const LOCAL_COVERS = {
  fogPass: '/src/assets/images/track_fog_pass_1796774846674.jpg',
  analogPulse: '/src/assets/images/track_analog_pulse_1796774847433.jpg',
  midnightTrain: '/src/assets/images/track_midnight_train_1796774849222.jpg',
  brassHorizon: '/src/assets/images/track_brass_horizon_1796774849201.jpg',
  rainCourtyard: '/src/assets/images/track_rain_courtyard_1796774851014.jpg',
  vinylEcho: '/src/assets/images/track_vinyl_echo_1796774851322.jpg',
};

export const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'صفحه اصلی' },
  { id: 'music', label: 'آهنگ‌ها' },
  { id: 'film', label: 'فیلم و عکس' },
  { id: 'about', label: 'درباره من' },
  { id: 'contact', label: 'پشتیبانی و تماس' },
  { id: 'faq', label: 'سوالات متداول' },
];

export const MUSIC_TRACKS: MusicTrack[] = [];

export const GALLERY_FRAMES: GalleryFrame[] = [
  {
    id: 'frame-hero',
    title: 'نمای کوهستان — گذرگاه مه',
    caption: 'سکانس افتتاحیه فیلم کوتاه گذرگاه مه؛ نورپردازی طبیعی سپیده‌دم با لنز آنامورفیک ۳۵ میلی‌متری.',
    src: STITCH_IMAGES.filmPremiereHero,
    fallbackSrc: LOCAL_COVERS.fogPass,
    camera: 'RED V-RAPTOR 8K VV',
    lens: '35MM ANAMORPHIC',
    exif: '35MM ANAMORPHIC · F/1.4 · ISO 200',
    colorSpace: '4K PRORES · 10-BIT COLOR',
  },
  {
    id: 'frame-1',
    title: 'کوپه قطار در گرگ‌ومیش',
    caption: 'فریم میانی با کنتراست گرم و سرد، اصلاح رنگ دستی در DaVinci Resolve بدون LUT آماده.',
    src: STITCH_IMAGES.filmGallery1,
    fallbackSrc: LOCAL_COVERS.midnightTrain,
    camera: 'SONY FX6 CINEMA LINE',
    lens: '50MM ANAMORPHIC',
    exif: '50MM ANAMORPHIC · F/1.8 · ISO 800',
    colorSpace: 'S-LOG3 · 10-BIT 4:2:2',
  },
  {
    id: 'frame-2',
    title: 'حیاط بارانی',
    caption: 'ثبت بازتاب نور فانوس روی سنگ‌فرش خیس همراه با صدابرداری محیطی استریو.',
    src: STITCH_IMAGES.filmGallery2,
    fallbackSrc: LOCAL_COVERS.rainCourtyard,
    camera: 'LEICA SL2-S',
    lens: '35MM SUMMILUX',
    exif: '35MM SUMMILUX · F/1.4 · ISO 400',
    colorSpace: '14-BIT DNG RAW',
  },
  {
    id: 'frame-3',
    title: 'پشت صحنه فیلمبرداری',
    caption: 'نمای مستند از تنظیم قاب و نور در لوکیشن اصلی پروژه وکتور.',
    src: STITCH_IMAGES.filmGallery3,
    fallbackSrc: LOCAL_COVERS.analogPulse,
    camera: 'SONY A7S III',
    lens: '24MM GM',
    exif: '24MM GM · F/2.0 · ISO 640',
    colorSpace: '4K PRORES · 10-BIT COLOR',
  },
];

export const TECHNICAL_FEATURES = [
  {
    icon: 'hd',
    title: 'اصلاح رنگ ۱۰ بیتی سینمایی 4K',
    description: 'خروجی ProRes 422 HQ با پروفایل رنگی اختصاصی و کنترل دقیق هایلایت‌ها و سایه‌ها.',
  },
  {
    icon: 'surround_sound',
    title: 'میکس و مستر صدای ۵.۱ استودیویی',
    description: 'طراحی صدا، فولی و مسترینگ استاندارد پخش سینمایی و هدفون با تفکیک کامل.',
  },
  {
    icon: 'photo_camera',
    title: '۲۰ فریم عکاسی اختصاصی با وضوح RAW',
    description: 'مجموعه فریم‌های قابل چاپ و فایل‌های خام RAW به همراه LUT اختصاصی پروژه.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'فایل‌ها و دانلود',
    question: 'فایل‌های مستر آهنگ‌ها و عکس‌ها با چه کیفیتی تحویل داده می‌شوند؟',
    answer:
      'تمام آثار صوتی با فرمت بدون افت کیفیت WAV (۲۴ بیت / ۹۶ یا ۴۸ کیلوهرتز) و FLAC عرضه می‌شوند. مجموعه فیلم‌ها با کیفیت 4K ProRes 10-bit و عکس‌ها به صورت فایل خام RAW به همراه نسخه آماده نمایش تحویل می‌گردند.',
  },
  {
    id: 'faq-2',
    category: 'فایل‌ها و دانلود',
    question: 'نحوه دریافت و خرید آثار از استودیو وکتور چگونه است؟',
    answer:
      'پس از انتخاب اثر مورد نظر در بخش آهنگ‌ها یا فیلم و عکس، می‌توانید از طریق دکمه تلگرام استودیو (@abdollwahab) یا فرم تماس مستقیم، لینک دانلود اختصاصی و فاکتور خود را در کمترین زمان دریافت کنید.',
  },
  {
    id: 'faq-3',
    category: 'آپلود آثار شما',
    question: 'آیا می‌توانم آهنگ، فیلم کوتاه یا عکس خودم را برای نمایش در سایت ارسال کنم؟',
    answer:
      'بله! استودیو وکتور بخشی از گالری را به آثار ساخته‌شده یا میکس و تدوین‌شده با همکاری شما اختصاص داده است. کافی است فایل پیش‌نمایش و توضیحات اثر را در تلگرام به آیدی @abdollwahab بفرستید تا پس از بررسی فنی و کیفی منتشر شود.',
  },
  {
    id: 'faq-4',
    category: 'سفارش اختصاصی',
    question: 'زمان تحویل پروژه‌های میکس و مسترینگ یا تدوین و اصلاح رنگ چقدر است؟',
    answer:
      'بسته به تعداد لاین‌ها و پیچیدگی پروژه، مسترینگ تک‌ترک بین ۲ تا ۳ روز کاری، میکس و مستر کامل ۴ تا ۷ روز کاری، و تدوین به همراه اصلاح رنگ ۱۰ بیتی فیلم کوتاه بین ۵ تا ۱۰ روز کاری زمان می‌برد.',
  },
  {
    id: 'faq-5',
    category: 'نسخه فیزیکی',
    question: 'ارسال نسخه‌های فیزیکی (مانند وینیل کلکسیونی) چگونه انجام می‌شود؟',
    answer:
      'نسخه‌های فیزیکی در بسته‌بندی ضدضربه و محافظ رطوبت، همراه با کد رهگیری پستی و لینک دانلود فوری نسخه دیجیتال ۲۴ بیتی به سراسر کشور ارسال می‌شوند.',
  },
  {
    id: 'faq-6',
    category: 'حق نشر و لایسنس',
    question: 'آیا امکان استفاده تجاری از موسیقی متن و فریم‌ها در ویدئو وجود دارد؟',
    answer:
      'بله، برای استفاده در فیلم، مستند، یوتیوب یا پروژه‌های تبلیغاتی، لایسنس اختصاصی یا غیرانحصاری به نام شما صادر می‌شود. برای استعلام شرایط لایسنس مستقیم در تلگرام پیام دهید.',
  },
];
