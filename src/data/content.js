import {
  BadgeCheck,
  BookOpenCheck,
  Building2,
  CircuitBoard,
  ClipboardCheck,
  Cog,
  Compass,
  Cpu,
  Factory,
  GraduationCap,
  Landmark,
  Layers,
  Lightbulb,
  MapPin,
  MessagesSquare,
  Monitor,
  Network,
  Rocket,
  Sparkles,
  Users,
  Wrench,
  Zap,
} from 'lucide-react';
import images from './images';

/* ------------------------------------------------------------------
   تنظیمات و محتوای سایت
   ---------------------------------------------------------------
   همهٔ متن‌ها، رشته‌ها، تصاویر، اخبار و اطلاعات تماس در همین فایل
   متمرکز شده‌اند. برای ویرایش سایت فقط همین فایل (و در صورت نیاز
   فایل‌های تصویر در src/assets/images) را تغییر دهید.
------------------------------------------------------------------- */

/* ---------------------------- اطلاعات هنرستان ---------------------------- */
export const school = {
  /* نام کامل رسمی هنرستان */
  name: 'هنرستان فنی‌وحرفه‌ای هیئت امنایی شهید حسن طهرانی مقدم',
  /* نام کوتاه برای لوگو، فوتر و عنوان‌های صفحه */
  shortName: 'هنرستان شهید طهرانی مقدم',
  logoTitle: 'هنرستان شهید طهرانی مقدم',
  logoSubtitle: 'فنی‌وحرفه‌ای · هیئت امنایی',
  type: 'هنرستان فنی‌وحرفه‌ای هیئت امنایی',
  city: 'تهران',
  district: 'منطقه ۱۴ تهران',

  /* نشانی کامل و تأییدشده */
  address: 'تهران، منطقه ۱۴، بزرگراه بسیج، ابتدای بلوار هجرت، نزدیک میدان شهید کلاهدوز',
  addressLines: [
    'تهران، منطقه ۱۴، بزرگراه بسیج،',
    'ابتدای بلوار هجرت، نزدیک میدان شهید کلاهدوز',
  ],
  landmark: 'نزدیک میدان شهید کلاهدوز',

  /* شمارهٔ تماس: تا زمانی که شمارهٔ تأییدشده را وارد نکنید، هیچ شماره‌ای
     در سایت نمایش داده نمی‌شود. نمونهٔ مقدار معتبر: '۰۲۱ ۳۳۰۰۰۰۰۰' */
  phone: '',

  /* موقعیت نقشه (میدان شهید کلاهدوز، منطقه ۱۴ تهران) */
  map: {
    lat: 35.6922127,
    lon: 51.4939079,
    embedUrl:
      'https://www.openstreetmap.org/export/embed.html?bbox=51.4859%2C35.6887%2C51.5019%2C35.6957&layer=mapnik&marker=35.6922127%2C51.4939079',
    osmUrl: 'https://www.openstreetmap.org/?mlat=35.6922127&mlon=51.4939079#map=17/35.69221/51.49391',
  },
};

/* --------------------------------- ناوبری -------------------------------- */
export const navLinks = [
  { label: 'صفحه اصلی', href: '#home' },
  { label: 'درباره هنرستان', href: '#about' },
  { label: 'رشته‌های تحصیلی', href: '#majors' },
  { label: 'امکانات آموزشی', href: '#facilities' },
  { label: 'گالری تصاویر', href: '#gallery' },
  { label: 'اخبار و اطلاعیه‌ها', href: '#news' },
  { label: 'تماس با ما', href: '#contact' },
];

export const sectionIds = navLinks.map((link) => link.href.slice(1));

/* ------------------------------ صفحه اصلی -------------------------------- */
export const hero = {
  badge: school.name,
  titleLead: 'آینده را با',
  titleHighlight: 'مهارت',
  titleTail: 'بسازید',
  titleFull: 'آینده را با مهارت بسازید',
  description:
    'در هنرستان فنی‌وحرفه‌ای شهید طهرانی مقدم، یادگیری از صفحات کتاب فراتر می‌رود. دانش‌آموزان مفاهیم را در عمل تجربه می‌کنند، پروژه می‌سازند و مهارت‌هایی به دست می‌آورند که برای ادامهٔ تحصیل و ورود به دنیای حرفه و فناوری به آن نیاز دارند.',
  primaryCta: { label: 'آشنایی با هنرستان', href: '#about' },
  secondaryCta: { label: 'مشاهده رشته‌ها', href: '#majors' },
  meta: [
    { icon: MapPin, label: 'منطقه ۱۴ تهران' },
    { icon: GraduationCap, label: '۶ رشتهٔ فنی‌وحرفه‌ای' },
  ],
  image: {
    src: images.hero,
    alt: 'دانش‌آموزان در حال کار گروهی روی یک پروژهٔ فنی در کارگاه',
  },
  imageNote: 'تصویر نمونه',
  imageCaption: {
    icon: Sparkles,
    title: 'یادگیری با تجربهٔ عملی',
    subtitle: 'از مفهوم تا ساخت؛ قدم‌به‌قدم',
  },
  floating: {
    top: {
      icon: GraduationCap,
      title: '۶ رشتهٔ تخصصی',
      subtitle: 'از مکانیک تا ساختمان',
    },
    bottom: {
      icon: BadgeCheck,
      title: 'آموزش پروژه‌محور',
      subtitle: 'تمرین، ساخت و ارائهٔ پروژه',
    },
  },
};

/* ------------------------------ نکات کلیدی -------------------------------- */
export const highlights = [
  {
    icon: GraduationCap,
    title: '۶ رشتهٔ تخصصی',
    subtitle: 'در شاخهٔ فنی‌وحرفه‌ای',
  },
  {
    icon: Landmark,
    title: 'هیئت امنایی',
    subtitle: 'الگوی مدیریت مشارکتی',
  },
  {
    icon: Wrench,
    title: 'آموزش مهارت‌محور',
    subtitle: 'یادگیری عملی و پروژه‌ای',
  },
  {
    icon: MapPin,
    title: 'منطقه ۱۴ تهران',
    subtitle: 'نزدیک میدان شهید کلاهدوز',
  },
];

/* ------------------------------ درباره هنرستان --------------------------- */
export const about = {
  eyebrow: 'درباره هنرستان',
  title: 'جایی که دانستن، به توانستن تبدیل می‌شود',
  lead: 'هنرستان فنی‌وحرفه‌ای هیئت امنایی شهید حسن طهرانی مقدم در منطقه ۱۴ تهران، دانش‌آموزان را برای مسیرهای تحصیلی و شغلی مرتبط با فناوری و صنعت آماده می‌کند.',
  paragraphs: [
    'در آموزش فنی‌وحرفه‌ای، مفهوم وقتی عمیق می‌شود که دانش‌آموز آن را با دست‌ها و تجربهٔ خود بیازماید. در این مسیر، یادگیری از آشنایی با مفاهیم پایه آغاز می‌شود و با تمرین، ساخت پروژه و حل مسئله ادامه پیدا می‌کند.',
    'رویکرد آموزشی هنرستان بر یادگیری عملی و پروژه‌محور استوار است؛ رویکردی که در آن دقت، نظم، کار تیمی و مسئولیت‌پذیری در کنار مهارت‌های فنی پرورش می‌یابد و زمینهٔ موفقیت در ادامهٔ تحصیل و محیط‌های حرفه‌ای را فراهم می‌کند.',
  ],
  pillars: [
    {
      icon: Wrench,
      title: 'یادگیری عملی',
      text: 'تبدیل مفاهیم کتاب درسی به تجربهٔ کارگاهی و تمرین واقعی.',
    },
    {
      icon: Lightbulb,
      title: 'تفکر فنی و حل مسئله',
      text: 'تحلیل مسئله، طراحی راه‌حل و ساخت نمونهٔ عملی برای درک بهتر.',
    },
    {
      icon: Users,
      title: 'کار تیمی و مسئولیت',
      text: 'پرورش نظم، دقت و همکاری در انجام پروژه‌های گروهی.',
    },
    {
      icon: Rocket,
      title: 'آمادگی برای آینده',
      text: 'پیوند یادگیری با فناوری، صنعت و ادامهٔ مسیر تحصیلی.',
    },
  ],
  quote: 'یادگیری وقتی ماندگار می‌شود که با دست‌ها، چشم‌ها و ذهن تجربه شود.',
  images: {
    main: {
      src: images.aboutMain,
      alt: 'دانش‌آموزان در حال تمرین عملی در کارگاه هنرستان',
    },
    detail: {
      src: images.aboutDetail,
      alt: 'جزئیات کار عملی روی تجهیزات فنی',
    },
  },
  imageNote: 'تصویر نمونه',
  cta: { label: 'مشاهدهٔ رشته‌های تحصیلی', href: '#majors' },
};

/* ------------------------------ رشته‌های تحصیلی -------------------------- */
export const majorsSection = {
  eyebrow: 'رشته‌های تحصیلی',
  title: 'شش مسیر، برای ساختن آینده',
  description:
    'هنرستان شهید طهرانی مقدم در شش رشتهٔ فنی‌وحرفه‌ای دانش‌آموز می‌پذیرد؛ هر رشته دریچه‌ای است به دنیایی از فناوری، خلاقیت و فرصت‌های تازه. رشتهٔ مورد علاقهٔ خود را بشناسید و مسیرتان را آگاهانه انتخاب کنید.',
  countValue: '۶',
  countLabel: 'رشتهٔ تحصیلی',
  countHint: 'همه در یک نگاه',
  imageNote: 'تصویر نمونه',
  helpText: 'در انتخاب رشته مردد هستید؟ مشاوره و راهنمایی لازم را از هنرستان بخواهید.',
  helpCta: { label: 'پرسش دربارهٔ انتخاب رشته', href: '#contact' },
  detailCta: 'دربارهٔ این رشته',
  detailModalEyebrow: 'رشته‌های تحصیلی',
  detailLearnTitle: 'در این رشته چه می‌آموزید؟',
  detailSkillsTitle: 'توانمندی‌های کلیدی',
  detailNote: 'برای اطلاع از سرفصل‌های دقیق آموزش و شرایط ثبت‌نام، با هنرستان در ارتباط باشید.',
};

export const majors = [
  {
    id: 'mechanics',
    name: 'مکانیک',
    icon: Cog,
    number: '۰۱',
    image: images.majorMechanics,
    imageAlt: 'کار روی موتور و سیستم‌های مکانیکی خودرو',
    description:
      'شناخت ساختار ماشین‌ها و سیستم‌های مکانیکی؛ از موتور و انتقال قدرت تا تعمیر، نگهداری و عیب‌یابی تجهیزات صنعتی.',
    skills: ['موتور و انتقال قدرت', 'تعمیر و نگهداری', 'عیب‌یابی'],
    details: {
      intro:
        'رشتهٔ مکانیک با قلب تپندهٔ صنعت و خودرو سر و کار دارد. در این رشته، مفاهیم فیزیک و مکانیک در قالب سیستم‌های واقعی آموخته می‌شوند تا هنرجو بتواند رفتار ماشین‌ها را بشناسد، عیب‌ها را پیدا کند و برای آن‌ها راه‌حل عملی ارائه دهد.',
      learn: [
        'اصول کار موتورهای احتراق داخلی و سیستم‌های انتقال قدرت',
        'آشنایی با سیستم‌های ترمز، تعلیق و فرمان خودرو',
        'عیب‌یابی، تعمیر و نگهداری ماشین‌آلات و تجهیزات صنعتی',
        'اندازه‌گیری دقیق و کار با ابزارهای تخصصی مکانیک',
      ],
    },
  },
  {
    id: 'electronics',
    name: 'الکترونیک',
    icon: CircuitBoard,
    number: '۰۲',
    image: images.majorElectronics,
    imageAlt: 'لحیم‌کاری و مونتاژ قطعات روی برد الکترونیکی',
    description:
      'طراحی، مونتاژ و عیب‌یابی مدارهای الکترونیکی؛ آشنایی با قطعات، سنسورها و سیستم‌های کنترل.',
    skills: ['مدارهای الکترونیکی', 'مونتاژ و عیب‌یابی', 'سنسور و کنترل'],
    details: {
      intro:
        'الکترونیک زبان مشترک دستگاه‌های هوشمند امروز است. هنرجوی این رشته یاد می‌گیرد چگونه مدارها را بخواند، بسازد و آزمایش کند و با قطعات و سنسورها، ایده‌های خود را به دستگاه‌های واقعی تبدیل کند.',
      learn: [
        'خواندن نقشه و تحلیل مدارهای الکترونیکی',
        'مونتاژ، لحیم‌کاری و ساخت بردهای الکترونیکی',
        'کار با ابزارهای اندازه‌گیری مانند مولتی‌متر و اسیلوسکوپ',
        'آشنایی با سنسورها، میکروکنترلرها و سیستم‌های کنترل',
      ],
    },
  },
  {
    id: 'electrotechnics',
    name: 'الکتروتکنیک',
    icon: Zap,
    number: '۰۳',
    image: images.majorElectrotechnics,
    imageAlt: 'کار روی تابلو و تجهیزات برقی صنعتی',
    description:
      'نصب، راه‌اندازی و نگهداری تجهیزات و تأسیسات برقی؛ از مدارهای روشنایی تا موتورهای الکتریکی.',
    skills: ['تأسیسات برقی', 'تابلوهای برق', 'موتورهای الکتریکی'],
    details: {
      intro:
        'الکتروتکنیک به برقِ صنعت و ساختمان می‌پردازد؛ از روشن کردن یک لامپ تا راه‌اندازی موتورهای بزرگ. هنرجو در این رشته با ایمنی برق، مدارها، تابلوها و تجهیزات حفاظتی آشنا می‌شود و مهارت نصب و نگهداری را تمرین می‌کند.',
      learn: [
        'طراحی و سیم‌کشی مدارهای روشنایی و قدرت',
        'آشنایی با تابلوهای برق و تجهیزات حفاظتی',
        'راه‌اندازی و کنترل موتورهای الکتریکی',
        'خواندن نقشه‌های برقی و رعایت اصول ایمنی',
      ],
    },
  },
  {
    id: 'machine-tools',
    name: 'ماشین ابزار',
    icon: Factory,
    number: '۰۴',
    image: images.majorMachineTools,
    imageAlt: 'دستگاه تراش و فرز صنعتی در حال ساخت قطعه',
    description:
      'کار با دستگاه‌های تراش، فرز و کنترل عددی برای ساخت و تولید قطعات صنعتی دقیق.',
    skills: ['تراش و فرز', 'کنترل عددی (CNC)', 'تولید قطعات'],
    details: {
      intro:
        'ماشین ابزار هنر ساختن قطعات دقیق است. هنرجو در این رشته با دستگاه‌های تراش، فرز و ماشین‌های کنترل عددی کار می‌کند و می‌آموزد چگونه از یک نقشه، قطعه‌ای واقعی و دقیق بسازد.',
      learn: [
        'اصول تراشکاری و فرزکاری قطعات صنعتی',
        'خواندن نقشه‌های فنی و اندازه‌گیری دقیق',
        'برنامه‌نویسی و کار با ماشین‌های کنترل عددی (CNC)',
        'رعایت ایمنی و نگهداری تجهیزات کارگاهی',
      ],
    },
  },
  {
    id: 'network-software',
    name: 'شبکه و نرم‌افزار رایانه‌ای',
    icon: Network,
    number: '۰۵',
    image: images.majorNetwork,
    imageAlt: 'فضای کار رایانه‌ای، شبکه و برنامه‌نویسی',
    description:
      'راه‌اندازی و مدیریت شبکه‌های رایانه‌ای، برنامه‌نویسی و طراحی نرم‌افزار، و آشنایی با امنیت اطلاعات.',
    skills: ['شبکه‌های رایانه‌ای', 'برنامه‌نویسی', 'طراحی نرم‌افزار'],
    details: {
      intro:
        'این رشته پلی است میان نرم‌افزار و زیرساخت‌های شبکه. هنرجو یاد می‌گیرد چگونه با کد مسئله‌ها را حل کند، نرم‌افزار بسازد و شبکه‌های رایانه‌ای را راه‌اندازی و مدیریت کند.',
      learn: [
        'مفاهیم پایهٔ شبکه، پیکربندی و مدیریت آن',
        'برنامه‌نویسی و طراحی الگوریتم',
        'طراحی و پیاده‌سازی نرم‌افزار و پایگاه داده',
        'آشنایی با امنیت اطلاعات و عیب‌یابی شبکه',
      ],
    },
  },
  {
    id: 'building',
    name: 'ساختمان',
    icon: Building2,
    number: '۰۶',
    image: images.majorBuilding,
    imageAlt: 'نقشهٔ ساختمانی، کلاه ایمنی و فضای ساخت‌وساز',
    description:
      'آشنایی با نقشه‌کشی و طراحی ساختمان، مصالح، متره و برآورد و اجرای پروژه‌های عمرانی.',
    skills: ['نقشه‌کشی', 'مصالح ساختمانی', 'اجرای پروژه'],
    details: {
      intro:
        'رشتهٔ ساختمان از ایده تا اجرا را در بر می‌گیرد. هنرجو با نقشه‌کشی، مصالح، محاسبات و مراحل اجرای ساختمان آشنا می‌شود و می‌آموزد چگونه یک طرح را به سازه‌ای واقعی تبدیل کند.',
      learn: [
        'نقشه‌کشی معماری و سازه با ابزارهای دستی و رایانه‌ای',
        'شناخت مصالح ساختمانی و کاربرد آن‌ها',
        'متره، برآورد و نقشه‌خوانی ساختمان',
        'آشنایی با مراحل اجرای پروژه‌های عمرانی',
      ],
    },
  },
];

/* ------------------------------ امکانات آموزشی --------------------------- */
export const facilitiesSection = {
  eyebrow: 'امکانات آموزشی',
  title: 'یادگیری، آنجا که به عمل می‌رسد',
  description:
    'آموزش فنی‌وحرفه‌ای در محیط‌های عملی جان می‌گیرد؛ جایی که دانش‌آموز مفاهیم را با ابزار، تجهیزات و پروژه‌های واقعی تجربه می‌کند. در ادامه، نگاهی داریم به فضاها و امکاناتی که در مسیر یادگیری فنی‌وحرفه‌ای نقش دارند.',
  note: 'تصاویر و توضیحات این بخش نمونه و جنبهٔ معرفی دارند و پس از دریافت تصاویر و اطلاعات واقعی هنرستان جایگزین می‌شوند.',
  imageNote: 'تصویر نمونه',
  moreLabel: 'مشاهدهٔ گالری تصاویر',
  moreHref: '#gallery',
  featuredTag: 'محور یادگیری عملی',
};

export const facilities = [
  {
    id: 'workshops',
    title: 'کارگاه‌های فنی',
    icon: Wrench,
    image: images.facilityWorkshop,
    imageAlt: 'نمای کلی یک کارگاه فنی و صنعتی با تجهیزات',
    description:
      'فضای تمرین مهارت‌های عملی؛ از کار با ابزار و تجهیزات تا ساخت، آزمون و ارزیابی پروژه‌های واقعی.',
    featured: true,
  },
  {
    id: 'electronics-lab',
    title: 'آزمایشگاه الکترونیک',
    icon: CircuitBoard,
    image: images.facilityElectronics,
    imageAlt: 'میز کار الکترونیک با برد مدار و تجهیزات اندازه‌گیری',
    description: 'ساخت، اندازه‌گیری و تحلیل مدارها برای درک عمیق‌تر مفاهیم الکترونیک و کنترل.',
  },
  {
    id: 'computer-lab',
    title: 'آزمایشگاه رایانه',
    icon: Monitor,
    image: images.facilityComputer,
    imageAlt: 'فضای آزمایشگاه رایانه با رایانه‌های رومیزی',
    description: 'تمرین برنامه‌نویسی، طراحی نرم‌افزار و پیکربندی شبکه در قالب پروژه‌های عملی.',
  },
  {
    id: 'training',
    title: 'محیط‌های کارآموزی عملی',
    icon: Users,
    image: images.facilityTraining,
    imageAlt: 'دانش‌آموزان در حال همکاری در یک پروژهٔ عملی',
    description: 'تجربهٔ کار گروهی و آشنایی با فضای حرفه‌ای برای آماده‌شدن ورود به دنیای کار.',
  },
  {
    id: 'equipment',
    title: 'تجهیزات آموزشی',
    icon: Cpu,
    image: images.facilityEquipment,
    imageAlt: 'ابزارها و تجهیزات آموزشی روی میز کار',
    description: 'آشنایی با ابزارها، دستگاه‌ها و فناوری‌های به‌کاررفته در رشته‌های فنی.',
  },
];

/* ------------------------------ گالری تصاویر ----------------------------- */
export const gallerySection = {
  eyebrow: 'گالری تصاویر',
  title: 'نگاهی به فضای یادگیری و فعالیت‌ها',
  description:
    'گزیده‌ای از تصاویر معرفی فضای هنرستان، کارگاه‌های فنی، فعالیت‌های آموزشی، پروژه‌های دانش‌آموزی و رویدادها. برای دیدن هر تصویر در اندازهٔ بزرگ‌تر روی آن کلیک کنید.',
  note: 'تصاویر این گالری نمونه هستند و با عکس‌های واقعی هنرستان جایگزین می‌شوند.',
  allLabel: 'همه',
  imageNote: 'تصویر نمونه',
};

export const galleryCategories = [
  { id: 'environment', label: 'فضای هنرستان' },
  { id: 'workshops', label: 'کارگاه‌های فنی' },
  { id: 'activities', label: 'فعالیت‌های آموزشی' },
  { id: 'projects', label: 'پروژه‌های دانش‌آموزی' },
  { id: 'events', label: 'رویدادها' },
];

/* ratio → CSS aspect-ratio used for the masonry crop */
export const gallery = [
  {
    id: 'g01',
    category: 'environment',
    title: 'نمای بیرونی هنرستان',
    image: images.gallery01,
    alt: 'نمای بیرونی یک ساختمان آموزشی',
    ratio: '4 / 3',
  },
  {
    id: 'g02',
    category: 'workshops',
    title: 'کارگاه ماشین‌ابزار و CNC',
    image: images.gallery02,
    alt: 'دستگاه تراش کنترل عددی در کارگاه',
    ratio: '3 / 4',
  },
  {
    id: 'g03',
    category: 'projects',
    title: 'پروژهٔ رباتیک دانش‌آموزی',
    image: images.gallery03,
    alt: 'ربات ساخته‌شده توسط دانش‌آموزان',
    ratio: '1 / 1',
  },
  {
    id: 'g04',
    category: 'activities',
    title: 'تمرین عملی در آزمایشگاه الکترونیک',
    image: images.gallery04,
    alt: 'دانش‌آموزان در حال کار روی برد الکترونیکی',
    ratio: '4 / 5',
  },
  {
    id: 'g05',
    category: 'environment',
    title: 'کلاس درس و ارائهٔ آموزش',
    image: images.gallery05,
    alt: 'فضای کلاس درس با دانش‌آموزان',
    ratio: '4 / 3',
  },
  {
    id: 'g06',
    category: 'workshops',
    title: 'کارگاه مکانیک',
    image: images.gallery06,
    alt: 'فضای کارگاه مکانیک و تجهیزات خودرو',
    ratio: '1 / 1',
  },
  {
    id: 'g07',
    category: 'projects',
    title: 'طراحی و برنامه‌نویسی',
    image: images.gallery07,
    alt: 'کار با رایانه و برنامه‌نویسی',
    ratio: '16 / 10',
  },
  {
    id: 'g08',
    category: 'events',
    title: 'گردهمایی و رویداد آموزشی',
    image: images.gallery08,
    alt: 'گروهی از دانش‌آموزان در یک رویداد آموزشی',
    ratio: '4 / 5',
  },
  {
    id: 'g09',
    category: 'activities',
    title: 'کار گروهی روی پروژهٔ عملی',
    image: images.gallery09,
    alt: 'دانش‌آموزان در حال کار گروهی روی یک پروژه',
    ratio: '3 / 4',
  },
  {
    id: 'g10',
    category: 'workshops',
    title: 'کارگاه ساختمان و نقشه‌کشی',
    image: images.gallery10,
    alt: 'نقشهٔ ساختمانی و ابزار کار',
    ratio: '4 / 3',
  },
  {
    id: 'g11',
    category: 'activities',
    title: 'آزمایشگاه رایانه و شبکه',
    image: images.gallery11,
    alt: 'فضای آزمایشگاه رایانه',
    ratio: '4 / 3',
  },
  {
    id: 'g12',
    category: 'events',
    title: 'رویداد و فعالیت گروهی',
    image: images.gallery12,
    alt: 'دانش‌آموزان در یک فعالیت گروهی',
    ratio: '3 / 4',
  },
];

/* ------------------------------ اخبار و اطلاعیه‌ها ------------------------ */
export const newsSection = {
  eyebrow: 'اخبار و اطلاعیه‌ها',
  title: 'تازه‌های هنرستان',
  description:
    'تازه‌ترین خبرها، اطلاعیه‌ها، رویدادهای آموزشی و فعالیت‌های هنرستان را از این بخش دنبال کنید.',
  notice:
    'مطالب این بخش نمونه هستند و پس از دریافت اخبار و اطلاعیه‌های واقعی هنرستان جایگزین می‌شوند.',
  sampleChip: 'نمونه',
  readCta: 'مطالعهٔ متن نمونه',
  modalNotice: 'این مطلب نمونه است و پس از دریافت متن واقعی، با خبر اصلی جایگزین می‌شود.',
};

export const news = [
  {
    id: 'n1',
    featured: true,
    kind: 'رویداد آموزشی',
    date: '۳۰ آذر ۱۴۰۵',
    title: 'برگزاری کارگاه معرفی رشته‌های فنی‌وحرفه‌ای برای دانش‌آموزان',
    excerpt:
      'در این کارگاه نمونه، دانش‌آموزان با شش رشتهٔ تحصیلی هنرستان و مسیرهای یادگیری عملی آن‌ها آشنا می‌شوند.',
    image: images.news1,
    imageAlt: 'دانش‌آموزان در حال آشنایی با پروژه‌های فنی',
    body: [
      'این مطلب یک متن نمونه است. در نسخهٔ نهایی، متن واقعی خبر دربارهٔ برگزاری کارگاه، زمان، مکان و جزئیات آن در همین بخش قرار می‌گیرد.',
      'هدف از برگزاری این‌گونه کارگاه‌ها، آشنایی دانش‌آموزان با رشته‌های فنی‌وحرفه‌ای و کمک به آن‌ها برای انتخاب آگاهانهٔ مسیر تحصیلی است. در این کارگاه، هر رشته با نمونه‌ای از تمرین‌ها و پروژه‌های عملی معرفی می‌شود.',
    ],
  },
  {
    id: 'n2',
    kind: 'اطلاعیه',
    date: '۲۳ آذر ۱۴۰۵',
    title: 'اطلاعیهٔ نمونه: راهنمای انتخاب رشته برای دانش‌آموزان و خانواده‌ها',
    excerpt:
      'نکاتی دربارهٔ شناخت علاقه‌ها، بررسی رشته‌ها و پرسش از هنرستان پیش از تصمیم‌گیری برای انتخاب رشته.',
    image: images.news2,
    imageAlt: 'فهرست رشته‌ها و راهنمای انتخاب رشته',
    body: [
      'این اطلاعیه یک متن نمونه است و هیچ تاریخ، شرط یا مدرک خاصی را اعلام نمی‌کند. متن نهایی پس از دریافت اطلاعیهٔ رسمی هنرستان در همین بخش قرار می‌گیرد.',
      'پیش از انتخاب رشته، پیشنهاد می‌شود علاقه‌ها و توانایی‌های خود را فهرست کنید، توضیحات شش رشتهٔ هنرستان را با دقت بخوانید و پرسش‌های خود را با هنرستان در میان بگذارید.',
    ],
  },
  {
    id: 'n3',
    kind: 'فعالیت هنرستان',
    date: '۱۶ آذر ۱۴۰۵',
    title: 'نمایشگاه نمونهٔ پروژه‌های عملی دانش‌آموزان',
    excerpt:
      'در این فعالیت نمونه، دانش‌آموزان پروژه‌های عملی خود را در قالب نمایشگاه ارائه می‌کنند و تجربهٔ ساخت را با دیگران به اشتراک می‌گذارند.',
    image: images.news3,
    imageAlt: 'ارائه و نمایش پروژه‌های دانش‌آموزی',
    body: [
      'این مطلب یک متن نمونه است. متن واقعی این فعالیت پس از دریافت گزارش و تصاویر هنرستان جایگزین می‌شود.',
      'ارائهٔ پروژه‌ها به دیگران، فرصتی برای تمرین بیان، اعتمادبه‌نفس و آشنایی با نگاه‌های تازه است؛ مهارت‌هایی که در کنار دانش فنی برای مسیر حرفه‌ای اهمیت دارند.',
    ],
  },
  {
    id: 'n4',
    kind: 'خبر',
    date: '۹ آذر ۱۴۰۵',
    title: 'بازدید آموزشی نمونه از فضای صنعتی و کارگاهی',
    excerpt:
      'در این بازدید نمونه، دانش‌آموزان از نزدیک با محیط‌های حرفه‌ای، ابزارها و فرایندهای کار آشنا می‌شوند.',
    image: images.news4,
    imageAlt: 'بازدید دانش‌آموزان از یک محیط صنعتی',
    body: [
      'این مطلب یک متن نمونه است و پس از دریافت خبر واقعی جایگزین می‌شود.',
      'بازدیدهای آموزشی به دانش‌آموزان کمک می‌کند ارتباط میان آموخته‌های کلاس و محیط‌های حرفه‌ای را ببینند و با فضای کار واقعی بیشتر آشنا شوند.',
    ],
  },
];

/* ------------------------------ ثبت‌نام و مشاوره ------------------------- */
export const admissions = {
  eyebrow: 'ثبت‌نام و مشاوره',
  title: 'مسیر حرفه‌ای‌شدن، از یک انتخاب درست شروع می‌شود',
  description:
    'اگر به ساختن، طراحی، برنامه‌نویسی یا کار با تجهیزات فنی علاقه دارید، یک رشتهٔ فنی‌وحرفه‌ای می‌تواند نقطهٔ شروع مسیر شما باشد. برای آشنایی با شرایط ثبت‌نام و راهنمایی در انتخاب رشته، همراه ما باشید.',
  primaryCta: 'راهنمای ثبت‌نام',
  secondaryCta: 'تماس با هنرستان',
  stepsTitle: 'مسیر ثبت‌نام در یک نگاه',
  note: 'زمان‌بندی، مدارک و شرایط ثبت‌نام از سوی هنرستان اعلام می‌شود.',
  points: [
    {
      icon: Compass,
      title: 'آشنایی با رشته‌ها',
      text: 'صفحهٔ رشته‌های تحصیلی را ببینید و با علاقه‌ها و توانایی‌های خود مقایسه کنید.',
    },
    {
      icon: MessagesSquare,
      title: 'مشاوره و پرسش',
      text: 'پرسش‌های خود دربارهٔ رشته‌ها و روند ثبت‌نام را با هنرستان در میان بگذارید.',
    },
    {
      icon: ClipboardCheck,
      title: 'ثبت‌نام طبق اعلام هنرستان',
      text: 'زمان‌بندی و مدارک لازم را از هنرستان دریافت کنید و مراحل ثبت‌نام را کامل کنید.',
    },
  ],
  guide: {
    eyebrow: 'راهنمای ثبت‌نام',
    title: 'از انتخاب رشته تا ثبت‌نام',
    intro:
      'این راهنما به‌صورت کلی مراحل آشنایی و ثبت‌نام را نشان می‌دهد. جزئیات دقیق، شامل زمان‌بندی و مدارک، از سوی هنرستان اعلام می‌شود.',
    steps: [
      {
        title: 'رشتهٔ مناسب را بشناسید',
        text: 'شش رشتهٔ هنرستان را مرور کنید و رشته‌هایی را که با علاقه و توانایی شما هم‌خوانی بیشتری دارند یادداشت کنید.',
      },
      {
        title: 'مشاوره بگیرید',
        text: 'پیش از تصمیم نهایی، پرسش‌های خود را دربارهٔ دروس، فضای آموزش و مسیر ادامهٔ تحصیل با هنرستان مطرح کنید.',
      },
      {
        title: 'مدارک را آماده کنید',
        text: 'فهرست مدارک مورد نیاز را از هنرستان دریافت کنید و پیش از مراجعه آن‌ها را کامل کنید.',
      },
      {
        title: 'ثبت‌نام را تکمیل کنید',
        text: 'مراحل ثبت‌نام را طبق راهنمایی هنرستان و در بازهٔ زمانی اعلام‌شده انجام دهید.',
      },
    ],
    note: 'این بخش هیچ تاریخ، هزینه یا شرط خاصی را اعلام نمی‌کند؛ همهٔ جزئیات فقط از طریق هنرستان اعلام می‌شود.',
    majorsCta: 'مشاهدهٔ رشته‌ها',
    contactCta: 'رفتن به بخش تماس',
  },
};

/* ------------------------------ تماس با ما ------------------------------- */
export const contact = {
  eyebrow: 'تماس با ما',
  title: 'در خدمت شما هستیم',
  description:
    'برای دریافت اطلاعات دربارهٔ رشته‌های تحصیلی، امکانات آموزشی یا روند ثبت‌نام، از راه‌های زیر با هنرستان در ارتباط باشید.',
  addressTitle: 'نشانی هنرستان',
  copyLabel: 'کپی نشانی',
  copiedLabel: 'کپی شد',
  copyErrorLabel: 'کپی نشد؛ نشانی را دستی انتخاب کنید.',
  phoneTitle: 'شمارهٔ تماس',
  phonePending: 'شمارهٔ تماس هنرستان به‌زودی در همین بخش اعلام می‌شود.',
  phonePendingHint: 'برای پیگیری، به نشانی هنرستان مراجعه کنید یا از طریق نقشه مسیر را ببینید.',
  callLabel: 'تماس تلفنی با هنرستان',
  routeLabel: 'مسیریابی روی نقشه',
  mapTitle: 'موقعیت هنرستان روی نقشه',
  mapCardTitle: 'محدودهٔ هنرستان',
  mapCardText: 'نزدیک میدان شهید کلاهدوز، منطقهٔ ۱۴ تهران',
  mapLinkLabel: 'مشاهده در نقشهٔ بزرگ‌تر',
  mapIframeTitle: 'نقشهٔ موقعیت هنرستان در منطقه ۱۴ تهران',
};

/* --------------------------------- فوتر --------------------------------- */
export const footer = {
  about:
    'معرفی هنرستان فنی‌وحرفه‌ای هیئت امنایی شهید حسن طهرانی مقدم؛ رشته‌های تحصیلی، فضای آموزشی، اخبار و راه‌های ارتباطی در یک نگاه.',
  quickTitle: 'دسترسی سریع',
  majorsTitle: 'رشته‌های تحصیلی',
  contactTitle: 'اطلاعات تماس',
  phonePending: 'شمارهٔ تماس به‌زودی اعلام می‌شود',
  sampleNote: 'تصاویر و برخی مطالب این وب‌سایت نمونه هستند و با محتوای واقعی هنرستان جایگزین می‌شوند.',
  creditsLabel: 'اعتبار تصاویر',
  backToTop: 'بازگشت به بالا',
  copyrightPrefix: 'تمامی حقوق برای هنرستان فنی‌وحرفه‌ای هیئت امنایی شهید حسن طهرانی مقدم محفوظ است.',
};

/* --------------------------- اعتبار و منابع تصاویر ----------------------- */
export const imageCredits = {
  eyebrow: 'منابع',
  title: 'اعتبار تصاویر',
  intro:
    'تصاویر این وب‌سایت نمونه هستند و از مجموعهٔ ویکی‌مدیا کامنز انتخاب شده‌اند. هر تصویر مطابق مجوز Creative Commons خود و با ذکر نام پدیدآورنده استفاده شده و برای نمایش بهتر تغییر اندازه یا برش داده شده است. این تصاویر با عکس‌های واقعی هنرستان جایگزین می‌شوند.',
  /* هر مورد: عنوان تصویر، پدیدآورنده، مجوز و پیوند منبع */
  items: [
    {
      title: 'دانش‌آموزان در حال کار گروهی روی پروژهٔ رباتیک',
      author: 'Giacomo Alessandroni',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Marconi_Robotics_Club_at_work.jpg',
    },
    {
      title: 'آموزش جوشکاری در کارگاه فنی',
      author: 'OJH',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Br%C3%A5vallagymnasiet_Norrk%C3%B6ping_svets_2019-09-06_14.57.52-1.jpg',
    },
    {
      title: 'دانش‌آموزان در حال ساخت ربات',
      author: 'Hoodr',
      license: 'CC BY-SA 3.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Students_work_on_robots_at_Ca%C3%B1ada_College.jpg',
    },
    {
      title: 'تعمیر خودرو در کارگاه مکانیکی',
      author: 'Igor Ovsyannykov',
      license: 'CC0',
      licenseUrl: 'http://creativecommons.org/publicdomain/zero/1.0/deed.en',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Car_Restoration_Workshop_(Unsplash).jpg',
    },
    {
      title: 'آزمایشگاه الکترونیک',
      author: 'Anant 69',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Electronics_Lab_of_SRMS_Engineering_College_Lucknow.jpg',
    },
    {
      title: 'برق‌کار در حال کار روی تأسیسات برقی',
      author: 'editor B',
      license: 'CC BY 2.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/2.0',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Electrician_Working.jpg',
    },
    {
      title: 'هنرجویان در کارگاه CNC',
      author: 'MCVSD social media',
      license: 'CC0',
      licenseUrl: 'http://creativecommons.org/publicdomain/zero/1.0/deed.en',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Moline_Coal_Valley_CNC_apprenticeship_program.jpg',
    },
    {
      title: 'کلاس برنامه‌نویسی و رایانه',
      author: 'Gkm563',
      license: 'CC0',
      licenseUrl: 'http://creativecommons.org/publicdomain/zero/1.0/deed.en',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:11_Hackathon_Coding_Session_Participants_Hall_View.jpg',
    },
    {
      title: 'ماکت‌سازی معماری',
      author: 'Tulane Public Relations',
      license: 'CC BY 2.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/2.0',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Architecture_Students_(5118388410).jpg',
    },
    {
      title: 'کارگاه مهندسی مکانیک',
      author: 'Hilda Raphael',
      license: 'CC0',
      licenseUrl: 'http://creativecommons.org/publicdomain/zero/1.0/deed.en',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Mechanical_engineering_workshop_at_Arusha_Technical_College,_Tanzania.jpg',
    },
    {
      title: 'بررسی برد الکترونیکی در محیط آموزشی',
      author: 'U.S. Army CERDEC',
      license: 'Public domain',
      licenseUrl: '',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:RISE_(Real-world_Internships_in_Science_%26_Technology)_2016_(28560209916).jpg',
    },
    {
      title: 'آزمایشگاه رایانه',
      author: 'SinglaNeha',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Computer_lab_in_Seaba_School_Lehragaga_Punjab.jpg',
    },
    {
      title: 'همکاری دانش‌آموزان روی پروژهٔ رباتیک',
      author: 'Senior Airman Austin Harvill',
      license: 'Public domain',
      licenseUrl: '',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Domo_arigato,_Mr._Roboto,_students_succeed_with_robotics_150930-F-XD389-022.jpg',
    },
    {
      title: 'کارگاه ساخت و تجهیزات آموزشی',
      author: 'Cjp24',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Lyc%C3%A9e_Albert-Claveille_07.jpg',
    },
    {
      title: 'نمای بیرونی مدرسه',
      author: 'Pierre-Louis Leclercq',
      license: 'CC BY 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/4.0',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Lyc%C3%A9e_Corot,_Savigny-sur-Orge_-_Leclercq_Associ%C3%A9s.jpg',
    },
    {
      title: 'دستگاه تراش CNC در کارگاه',
      author: 'Whoisjohngalt',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Tsugami_CNC_Lathe.jpg',
    },
    {
      title: 'ربات مسابقه‌ای دانش‌آموزی',
      author: 'Noah Wulf',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:VEX_Robotics_Competition_Robot.jpg',
    },
    {
      title: 'لحیم‌کاری برد الکترونیکی',
      author: 'Krzysztof Popławski',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:8_%C5%9Al%C4%85ski_Festiwal_Nauki,_MCK,_Katowice,,_09.12.2024,_1234.jpg',
    },
    {
      title: 'کلاس درس',
      author: 'Harrison Keely',
      license: 'CC BY 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/4.0',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Students_in_a_public_high_school_classroom_in_Hayesville,_North_Carolina.jpg',
    },
    {
      title: 'مکانیک در حال تعمیر خودرو',
      author: 'Shixart1985',
      license: 'CC BY 2.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/2.0',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Car_mechanic_worker_repairing_suspension_of_lifted_automobile_at_auto_repair_garage_shop.jpg',
    },
    {
      title: 'دانش‌آموز در حال برنامه‌نویسی',
      author: 'U.S. Army photo by Sgt. Austin Baker',
      license: 'Public domain',
      licenseUrl: '',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Local_unit_supports_high_school_STEM_program_(7476673).jpg',
    },
    {
      title: 'گروهی از دانش‌آموزان در محیط مدرسه',
      author: 'Sibay Venus',
      license: 'CC0',
      licenseUrl: 'http://creativecommons.org/publicdomain/zero/1.0/deed.en',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Group_of_Students_Posing_Together_Inside_a_School.jpg',
    },
    {
      title: 'نقشهٔ ساختمانی',
      author: 'Silvio Danini',
      license: 'Public domain',
      licenseUrl: '',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:A.V.Kozolov_Blueprints.jpg',
    },
    {
      title: 'دانش‌آموزان در آزمایشگاه رایانه',
      author: 'Shri Ramswaroop Memorial Public School',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Computer_Lab_-_SRMPS_-_Shri_Ramswaroop_Memorial_Public_School.jpg',
    },
    {
      title: 'میدان مسابقهٔ رباتیک',
      author: 'Ismart733',
      license: 'CC0',
      licenseUrl: 'http://creativecommons.org/publicdomain/zero/1.0/deed.en',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:FRC_field_2025MITVC.jpg',
    },
    {
      title: 'دانش‌آموزان در حال آزمایش پروژهٔ رباتیک',
      author: 'NASA Armstrong Flight Research Center',
      license: 'Public domain',
      licenseUrl: '',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Students_Test_their_LEGO_Rover_Prototype_(AFRC2019-0261-094).jpg',
    },
    {
      title: 'گفت‌وگوی گروهی دانش‌آموزان در کلاس',
      author: 'Harrison Keely',
      license: 'CC BY 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/4.0',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Students_in_a_high_school_classroom_in_North_Carolina_10.jpg',
    },
    {
      title: 'نمایشگاه پروژه‌های دانش‌آموزی',
      author: 'U.S. Air Force photo by Senior Airman Lexie West',
      license: 'Public domain',
      licenseUrl: '',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Homeschool_students_compete_in_science_fair_(5130167).jpg',
    },
    {
      title: 'کارگاه و فضای ساخت‌وساز',
      author: 'Boudoirphotographyguide',
      license: 'CC BY 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/4.0',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Construction_Photography_of_Workers_on_Site_by_Construction_Photographer_Daniel_Mekis.jpg',
    },
  ],
};

/* ------------------------- فهرست بخش‌ها برای ناوبری ----------------------- */
export const brand = {
  icon: BookOpenCheck,
  layers: Layers,
};
