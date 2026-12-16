export type Lang = 'en' | 'id';

export interface ServiceGroup {
  label: string;
  items: string[];
}

export interface ServiceItem {
  id: string;
  num: string;
  title: string;
  shortTitle: string;
  summary: string;
  details: string;
  image: string;
  imageAlt: string;
  iconSrc: string;
  groups?: ServiceGroup[];
  points: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const SITE_BASE = {
  brandName: 'PAS Consultancy',
  legalName: 'PT Pancarona Amerta Strategy',
  siteUrl: 'https://www.pas-pt.com',
  address:
    'AXA Tower Lantai 32 Suite 02, Jl. Prof. Dr. Satrio Kav. 18, Kuningan City, Karet Kuningan, Kecamatan Setiabudi, Kota Jakarta Selatan, DKI Jakarta 12940',
  shortAddress: 'AXA Tower Lantai 32 Suite 02, Kuningan City, Jakarta Selatan',
  streetAddress:
    'AXA Tower Lantai 32 Suite 02, Jl. Prof. Dr. Satrio Kav. 18, Kuningan City, Karet Kuningan, Kecamatan Setiabudi',
  city: 'Jakarta Selatan',
  postalCode: '12940',
  country: 'ID',
  geo: {
    lat: -6.2246,
    lng: 106.8295,
  },
  phone: '021 - 50321892',
  phoneHref: 'tel:+622150321892',
  whatsappHref: 'https://wa.me/6281617288826',
  email: 'support@pas-pt.com',
  emailHref: 'mailto:support@pas-pt.com',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=AXA+Tower+Kuningan+City,+Jl.+Prof.+Dr.+Satrio+Kav.+18,+Jakarta+Selatan&t=&z=16&ie=UTF8&iwloc=&output=embed',
  mapsPlaceUrl:
    'https://maps.google.com/?q=AXA+Tower+Kuningan+City,+Jl.+Prof.+Dr.+Satrio+Kav.+18,+Jakarta+Selatan+12940',
  lastUpdated: 'April 17, 2025',
  lastUpdatedId: '17 April 2025',
  copyrightYear: 2026,
  childBrand: {
    name: 'Sahabat Trader',
    url: 'https://sahabattrader.com',
  },
} as const;

export function localizeHref(href: string, lang: Lang): string {
  if (lang === 'en') return href;
  if (href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('tel:')) {
    return href;
  }
  if (href.startsWith('#')) return href;
  if (href === '/') return '/id/';
  if (href.startsWith('/#')) return `/id${href}`;
  if (href.startsWith('/id/') || href === '/id') return href;
  return `/id${href}`;
}

export function getAlternateLangPath(pathname: string, targetLang: Lang): string {
  const clean = pathname.replace(/\/+$/, '') || '/';
  const isCurrentlyId = clean === '/id' || clean.startsWith('/id/');
  if (targetLang === 'id') {
    if (isCurrentlyId) return clean === '/id' ? '/id/' : `${clean}/`;
    return clean === '/' ? '/id/' : `/id${clean}/`;
  }
  if (!isCurrentlyId) return clean === '/' ? '/' : `${clean}/`;
  const stripped = clean.slice(3) || '/';
  return stripped === '/' ? '/' : `${stripped}/`;
}

const SERVICES_EN: ServiceItem[] = [
  {
    id: 'training',
    num: '01',
    title: 'Training',
    shortTitle: 'Training',
    summary: 'Structured Basic, Intermediate / Advance, and VIP Bootcamp tracks in flexible formats.',
    details:
      'Comprehensive futures and SPA education (forex, gold, indices) covering chart reading, market structure, macro fundamentals, BAPPEBTI broker legality, position sizing, live MT4/MT5 practice, and intensive 2-day VIP bootcamps.',
    image: '/images/service-training-new.jpg',
    imageAlt: 'Indonesian trading instructor guiding professionals around candlestick charts in Jakarta',
    iconSrc: '/images/icon-curriculum-layers.png',
    groups: [
      {
        label: 'Basic',
        items: ['1 on 1', 'Small Group Session', 'General Admission'],
      },
      {
        label: 'Intermediate / Advance',
        items: ['1 on 1', 'Small Group Session', 'General Admission'],
      },
      {
        label: 'VIP Bootcamp',
        items: ['Intensive 2-Day Weekend Bootcamp (Offline / Hybrid)'],
      },
    ],
    points: [
      'Basic: 1 on 1 · Small Group Session · General Admission',
      'Intermediate / Advance: 1 on 1 · Small Group Session · General Admission',
      'VIP Bootcamp: Intensive 2-Day Weekend Bootcamp',
    ],
  },
  {
    id: 'persiapan-cwpa',
    num: '02',
    title: 'Persiapan CWPA',
    shortTitle: 'Persiapan CWPA',
    summary: 'Certification preparation for Bursa, LSP PBK, TLUP, and exam competency.',
    details:
      'Focused exam and competency preparation covering PBK law, BAPPEBTI regulations, exchange and clearing mechanics, SPA products, professional ethics, and mock exams. Offered as an all-inclusive certification bundle or preparation-only training.',
    image: '/images/service-cwpa-new.jpg',
    imageAlt: 'Finance professional studying structured CWPA certification materials in Jakarta',
    iconSrc: '/images/icon-shield.png',
    points: [
      'All Include Pelatihan Bursa, LSP PBK, TLUP, Pendaftaran Sertifikasi',
      'Pelatihan Persiapan Only (Exam Material & Mock Tests)',
    ],
  },
  {
    id: 'ai-modul-training',
    num: '03',
    title: 'AI Modul Training',
    shortTitle: 'AI Modul Training',
    summary: 'Hands-on AI workflows for educational chatbots, custom indicators, and trading tools.',
    details:
      'Practical technical training and development for compliant educational chatbots (WhatsApp, Telegram, web), custom MT4/MT5/TradingView indicators, trade managers and automated journals, plus AI-assisted MQL4/5, Pine Script, and Python coding.',
    image: '/images/service-ai-modul-new.jpg',
    imageAlt: 'Trading technologist developing AI chatbots, indicators, and trading tools on dual screens',
    iconSrc: '/images/icon-bars.png',
    points: [
      'AI Chatbot Development',
      'Analysis Indicator Development',
      'Trading Tools Enhancement',
      'AI Trading Tools Coding Generator',
    ],
  },
  {
    id: 'money-manager-skills',
    num: '04',
    title: 'Money Manager Skills Program',
    shortTitle: 'Money Manager Skills',
    summary: 'Applied portfolio management, quantitative challenges, and simulated competitions.',
    details:
      'Develop disciplined allocation, strict drawdown control, and quantitative/algorithmic strategies through structured demo competitions judged on consistency and risk discipline, complete with practitioner workshops and performance reviews.',
    image: '/images/service-money-manager-new.jpg',
    imageAlt: 'Traders competing in a Jakarta trading simulation competition with portfolio risk monitors',
    iconSrc: '/images/icon-compass.png',
    points: [
      'Trading Simulation Competition',
      'Campus Quantitative Trading Competition',
      'Money Manager Skill Growth Competition',
    ],
  },
  {
    id: 'signal-trading',
    num: '05',
    title: 'Signal Trading',
    shortTitle: 'Signal Trading',
    summary: 'Structured market signals with entry, SL, TP, and analytical rationale.',
    details:
      'Actionable market signals backed by clear analytical reasoning, entry, stop-loss, and take-profit levels. Choose from educational Entry Level breakdowns, Professional weekly outlooks, or Trade for Living daily analysis and live review sessions.',
    image: '/images/service-signal-trading-new.jpg',
    imageAlt: 'Trader reviewing structured market signals and risk levels in Jakarta',
    iconSrc: '/images/icon-candlesticks.png',
    points: [
      'Trade for Living (Up to 30 signals per week)',
      'Professional (Up to 10 signals per week)',
      'Entry Level (Up to 3 signals per week)',
    ],
  },
  {
    id: 'b2b-cooperation',
    num: '06',
    title: 'B2B Cooperation',
    shortTitle: 'B2B Cooperation',
    summary: 'White-label education, corporate training, campus partnerships, and partner tools.',
    details:
      'Tailored B2B partnerships for brokers, IBs, corporations, and universities covering white-label trader education, market analysis content supply, institutional workshops, and custom educational chatbots or trading utilities.',
    image: '/images/service-b2b-new.jpg',
    imageAlt: 'Corporate and institutional trading education workshop in Jakarta',
    iconSrc: '/images/icon-globe.png',
    points: [
      'White-Label Education for Brokers & IBs',
      'Corporate Education & Campus Partnerships',
      'Market Analysis Content & Partner AI Tools',
    ],
  },
];

const SERVICES_ID: ServiceItem[] = [
  {
    id: 'training',
    num: '01',
    title: 'Training',
    shortTitle: 'Training',
    summary: 'Kurikulum terstruktur Basic, Intermediate / Advance, dan VIP Bootcamp yang fleksibel.',
    details:
      'Edukasi perdagangan berjangka dan SPA (forex, emas, indeks) mencakup cara baca chart, market structure, analisa fundamental, legalitas broker BAPPEBTI, manajemen risiko, praktik live di MT4/MT5, serta VIP Bootcamp intensif 2 hari.',
    image: '/images/service-training-new.jpg',
    imageAlt: 'Instruktur trading Indonesia membimbing peserta membaca grafik candlestick di Jakarta',
    iconSrc: '/images/icon-curriculum-layers.png',
    groups: [
      {
        label: 'Basic',
        items: ['1 on 1', 'Small Group Session', 'General Admission'],
      },
      {
        label: 'Intermediate / Advance',
        items: ['1 on 1', 'Small Group Session', 'General Admission'],
      },
      {
        label: 'VIP Bootcamp',
        items: ['Bootcamp Intensif 2 Hari Akhir Pekan (Offline / Hybrid)'],
      },
    ],
    points: [
      'Basic: 1 on 1 · Small Group Session · General Admission',
      'Intermediate / Advance: 1 on 1 · Small Group Session · General Admission',
      'VIP Bootcamp: Bootcamp Intensif 2 Hari Akhir Pekan',
    ],
  },
  {
    id: 'persiapan-cwpa',
    num: '02',
    title: 'Persiapan CWPA',
    shortTitle: 'Persiapan CWPA',
    summary: 'Persiapan sertifikasi lengkap untuk Bursa, LSP PBK, TLUP, dan ujian kompetensi.',
    details:
      'Pelatihan materi ujian dan uji kompetensi mencakup UU PBK, peraturan BAPPEBTI, mekanisme bursa & kliring, produk SPA, etika profesi, serta try-out ujian. Tersedia paket all-include hingga sertifikasi atau pelatihan materi ujian saja.',
    image: '/images/service-cwpa-new.jpg',
    imageAlt: 'Profesional keuangan mempelajari materi sertifikasi CWPA di Jakarta',
    iconSrc: '/images/icon-shield.png',
    points: [
      'All Include Pelatihan Bursa, LSP PBK, TLUP, Pendaftaran Sertifikasi',
      'Pelatihan Persiapan Only (Materi Ujian & Try-Out)',
    ],
  },
  {
    id: 'ai-modul-training',
    num: '03',
    title: 'AI Modul Training',
    shortTitle: 'AI Modul Training',
    summary: 'Pelatihan dan pengembangan chatbot AI, indikator kustom, dan tools trading.',
    details:
      'Pelatihan teknis dan pengembangan chatbot AI untuk edukasi/CS (WhatsApp, Telegram, website) dengan guardrail kepatuhan, indikator kustom MT4/MT5/TradingView, trade manager & jurnal otomatis, serta coding generator MQL4/5, Pine Script, dan Python.',
    image: '/images/service-ai-modul-new.jpg',
    imageAlt: 'Pengembang teknologi trading membuat chatbot AI, indikator, dan tools trading',
    iconSrc: '/images/icon-bars.png',
    points: [
      'AI Chatbot Development',
      'Analysis Indicator Development',
      'Trading Tools Enhancement',
      'AI Trading Tools Coding Generator',
    ],
  },
  {
    id: 'money-manager-skills',
    num: '04',
    title: 'Money Manager Skills Program',
    shortTitle: 'Money Manager Skills',
    summary: 'Pengembangan skill pengelolaan portofolio, kompetisi quant, dan simulasi trading.',
    details:
      'Asah alokasi modal, kontrol drawdown ketat, dan strategi kuantitatif/algoritmik melalui kompetisi akun simulasi yang menilai konsistensi dan disiplin risiko, dilengkapi workshop pra-kompetisi serta mentoring praktisi.',
    image: '/images/service-money-manager-new.jpg',
    imageAlt: 'Peserta kompetisi simulasi trading dan manajemen risiko portofolio di Jakarta',
    iconSrc: '/images/icon-compass.png',
    points: [
      'Trading Simulation Competition',
      'Campus Quantitative Trading Competition',
      'Money Manager Skill Growth Competition',
    ],
  },
  {
    id: 'signal-trading',
    num: '05',
    title: 'Signal Trading',
    shortTitle: 'Signal Trading',
    summary: 'Signal pasar terstruktur lengkap dengan entry, SL, TP, dan alasan analisa.',
    details:
      'Signal trading terstruktur dengan level entry, SL, TP, dan penjelasan analisa. Tersedia paket Entry Level untuk fokus belajar, Professional dengan outlook mingguan, hingga Trade for Living dengan analisa harian dan sesi live.',
    image: '/images/service-signal-trading-new.jpg',
    imageAlt: 'Trader meninjau signal pasar terstruktur dan level manajemen risiko di Jakarta',
    iconSrc: '/images/icon-candlesticks.png',
    points: [
      'Trade for Living (Hingga 30 signal per minggu)',
      'Professional (Hingga 10 signal per minggu)',
      'Entry Level (Hingga 3 signal per minggu)',
    ],
  },
  {
    id: 'b2b-cooperation',
    num: '06',
    title: 'B2B Cooperation',
    shortTitle: 'B2B Cooperation',
    summary: 'Edukasi white-label broker/IB, program korporat, kemitraan kampus, dan tools partner.',
    details:
      'Kerja sama B2B yang disesuaikan untuk broker, IB, korporasi, dan universitas meliputi edukasi white-label, program pelatihan korporat & kampus, penyediaan konten analisa pasar, serta pengembangan chatbot dan tools bagi partner.',
    image: '/images/service-b2b-new.jpg',
    imageAlt: 'Workshop edukasi trading korporat dan institusi di Jakarta',
    iconSrc: '/images/icon-globe.png',
    points: [
      'Edukasi White-Label untuk Broker & IB',
      'Program Edukasi Korporat & Kemitraan Kampus',
      'Penyediaan Konten Analisa Pasar & Chatbot/Tools Partner',
    ],
  },
];

const FAQS_EN: FaqItem[] = [
  {
    question: 'Does PAS Consultancy hold or manage client funds?',
    answer:
      'No. PT Pancarona Amerta Strategy provides education and trading consultancy exclusively. We never accept deposits, pool funds, or execute trades on your behalf.',
  },
  {
    question: 'Who are your advisory programs suited for?',
    answer:
      'We work with both developing traders who want a structured, risk-first foundation and experienced participants seeking CWPA certification prep, AI trading tools, or an objective audit of their performance.',
  },
  {
    question: 'Can consultations take place in person in Jakarta?',
    answer:
      'Yes. Private consultations can be scheduled by appointment at our office in AXA Tower, Level 32, Suite 02, Kuningan City, South Jakarta, or conducted online.',
  },
  {
    question: 'How does PAS Consultancy relate to Sahabat Trader?',
    answer:
      'PT Pancarona Amerta Strategy focuses on private advisory, structured training, CWPA prep, and B2B cooperation, while Sahabat Trader serves as our retail community and mentorship ecosystem.',
  },
];

const FAQS_ID: FaqItem[] = [
  {
    question: 'Apakah PAS Consultancy menerima atau mengelola dana nasabah?',
    answer:
      'Tidak. PT Pancarona Amerta Strategy hanya menyediakan layanan edukasi dan konsultasi trading. Kami tidak pernah menerima deposit, menghimpun dana, atau mengeksekusi transaksi atas nama Anda.',
  },
  {
    question: 'Untuk siapa program edukasi dan konsultasi PAS dirancang?',
    answer:
      'Program kami ditujukan bagi trader pemula yang ingin membangun fondasi disiplin risiko, praktisi yang membutuhkan persiapan sertifikasi CWPA atau pengembangan AI tools, hingga institusi dan korporasi melalui kerja sama B2B.',
  },
  {
    question: 'Apakah konsultasi dapat dilakukan secara langsung di Jakarta?',
    answer:
      'Ya. Sesi konsultasi privat dapat dijadwalkan dengan perjanjian di kantor kami di AXA Tower Lantai 32 Suite 02, Kuningan City, Jakarta Selatan, atau dilakukan secara online.',
  },
  {
    question: 'Bagaimana hubungan PAS Consultancy dengan Sahabat Trader?',
    answer:
      'PT Pancarona Amerta Strategy berfokus pada layanan konsultasi privat, pelatihan terstruktur, persiapan CWPA, dan kerja sama B2B, sedangkan Sahabat Trader merupakan ekosistem komunitas dan mentoring bagi trader ritel di Indonesia.',
  },
];

export function getSite(lang: Lang = 'en') {
  const isId = lang === 'id';
  return {
    ...SITE_BASE,
    lang,
    description: isId
      ? 'PT Pancarona Amerta Strategy (PAS Consultancy) menghadirkan edukasi forex terstruktur, persiapan CWPA, AI modul trading, dan konsultasi privat di Kuningan City, Jakarta Selatan.'
      : 'PT Pancarona Amerta Strategy (PAS Consultancy) delivers structured forex curricula, CWPA certification prep, AI trading modules, and private consultancy from AXA Tower, Kuningan City, South Jakarta.',
    officeHours: isId
      ? 'Senin - Jumat, 09:00 - 17:30 WIB'
      : 'Monday - Friday, 09:00 - 17:30 WIB',
    lastUpdatedDisplay: isId ? SITE_BASE.lastUpdatedId : SITE_BASE.lastUpdated,
    childBrand: {
      ...SITE_BASE.childBrand,
      summary: isId
        ? 'Di samping layanan konsultasi privat, PT Pancarona Amerta Strategy mengelola Sahabat Trader, platform komunitas edukasi dan mentoring bagi trader ritel di seluruh Indonesia.'
        : 'Alongside our private consultancy practice, PT Pancarona Amerta Strategy operates Sahabat Trader, an educational community and mentorship platform for retail traders across Indonesia.',
    },
    navigation: isId
      ? [
          { label: 'Beranda', href: '/id/' },
          { label: 'Layanan', href: '/id/services/' },
          { label: 'Tentang Kami', href: '/id/about-us/' },
          { label: 'Kontak', href: '/id/contact/' },
        ]
      : [
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services/' },
          { label: 'About', href: '/about-us/' },
          { label: 'Contact', href: '/contact/' },
        ],
    legalLinks: isId
      ? [
          { label: 'Syarat & Ketentuan', href: '/id/terms-and-conditions/' },
          { label: 'Kebijakan Privasi', href: '/id/privacy-policy/' },
        ]
      : [
          { label: 'Terms & Conditions', href: '/terms-and-conditions/' },
          { label: 'Privacy Policy', href: '/privacy-policy/' },
        ],
    services: isId ? SERVICES_ID : SERVICES_EN,
    faqs: isId ? FAQS_ID : FAQS_EN,
    riskDisclaimer: isId
      ? 'Perdagangan berjangka dan forex mengandung risiko kerugian yang besar dan tidak sesuai untuk setiap investor. PT Pancarona Amerta Strategy hanya menyediakan layanan edukasi dan konsultasi serta tidak menawarkan pengelolaan dana atau jaminan keuntungan.'
      : 'Foreign exchange and futures trading carry substantial risk of loss and are not suitable for every investor. PT Pancarona Amerta Strategy provides education and consultancy only and does not offer fund management or guaranteed returns.',
  };
}

// Default English export for backward compatibility
export const SITE = getSite('en');
