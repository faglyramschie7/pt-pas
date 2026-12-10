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

export const SITE = {
  brandName: 'PAS Consultancy',
  legalName: 'PT Pancarona Amerta Strategy',
  siteUrl: 'https://www.pas-pt.com',
  description:
    'PT Pancarona Amerta Strategy (PAS Consultancy) delivers structured forex curricula and private trading consultancy from Sudirman 7.8, Jakarta.',
  address:
    'Sudirman 7.8 Tower, Level 16, Unit 1 & 2, Jl. Jend. Sudirman Kav. 7-8, Jakarta Pusat 10220, Indonesia',
  shortAddress: 'Sudirman 7.8 Tower, Level 16, Jakarta',
  streetAddress: 'Sudirman 7.8 Tower Level 16 Unit 1 & 2, Jl. Jend. Sudirman Kav. 7-8',
  city: 'Jakarta Pusat',
  postalCode: '10220',
  country: 'ID',
  geo: {
    lat: -6.2084717,
    lng: 106.817678,
  },
  phone: '+62 816-1728-8826',
  phoneHref: 'tel:+6281617288826',
  whatsappHref: 'https://wa.me/6281617288826',
  // Swap to a @pas-pt.com corporate address when ready.
  email: 'pancaronamerta@gmail.com',
  emailHref: 'mailto:pancaronamerta@gmail.com',
  officeHours: 'Monday – Friday, 09:00 – 17:30 WIB',
  mapsEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.4179740366026!2d106.81767797355417!3d-6.20847166081174!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f4031fe69b99%3A0x4987961ef4203d98!2sSudirman%207.8!5e0!3m2!1sen!2sid!4v1745377358669!5m2!1sen!2sid',
  mapsPlaceUrl: 'https://maps.google.com/?q=Sudirman+7.8+Tower,+Jl.+Jend.+Sudirman+Kav.+7-8,+Jakarta',
  lastUpdated: 'April 17, 2025',
  copyrightYear: 2026,
  childBrand: {
    name: 'Sahabat Trader',
    url: 'https://sahabattrader.com',
    summary:
      'Alongside our private consultancy practice, PT Pancarona Amerta Strategy operates Sahabat Trader, an educational community and mentorship platform for retail traders across Indonesia.',
  },
  navigation: [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services/' },
    { label: 'About', href: '/about-us/' },
    { label: 'Contact', href: '/contact/' },
  ],
  legalLinks: [
    { label: 'Terms & Conditions', href: '/terms-and-conditions/' },
    { label: 'Privacy Policy', href: '/privacy-policy/' },
  ],
  services: [
    {
      id: 'training',
      num: '01',
      title: 'Training',
      shortTitle: 'Training',
      summary: 'Structured Basic and Intermediate / Advance forex tracks in flexible formats.',
      details:
        'Comprehensive forex education structured across Basic and Intermediate / Advance levels. Available in Jakarta or online in the format that fits your schedule.',
      image: '/images/program-training.png',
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
      ],
      points: [
        'Basic: 1 on 1 · Small Group Session · General Admission',
        'Intermediate / Advance: 1 on 1 · Small Group Session · General Admission',
      ],
    },
    {
      id: 'persiapan-cwpa',
      num: '02',
      title: 'Persiapan CWPA',
      shortTitle: 'Persiapan CWPA',
      summary: 'Certification preparation for Bursa, LSP PBK, and TLUP.',
      details:
        'Focused exam and competency preparation for prospective licensed futures professionals, offered as a complete end-to-end bundle or preparation-only training.',
      image: '/images/program-cwpa.png',
      imageAlt: 'Finance professional studying structured CWPA certification materials in Jakarta',
      iconSrc: '/images/icon-shield.png',
      points: [
        'All Include Pelatihan Bursa, LSP PBK, TLUP, Pendaftaran Sertifikasi',
        'Pelatihan persiapan only',
      ],
    },
    {
      id: 'ai-modul-training',
      num: '03',
      title: 'AI Modul Training',
      shortTitle: 'AI Modul Training',
      summary: 'Hands-on AI workflows for indicators, chatbots, and trading tools.',
      details:
        'Practical technical training focused on building and enhancing custom AI-assisted trading utilities, analytical indicators, and automated coding workflows.',
      image: '/images/program-ai-modul.png',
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
      summary: 'Applied capital management practice and competitive simulation.',
      details:
        'Develop disciplined allocation, drawdown control, and live-market decision making through structured portfolio management challenges.',
      image: '/images/program-money-manager.png',
      imageAlt: 'Traders competing in a Jakarta trading simulation competition with portfolio risk monitors',
      iconSrc: '/images/icon-compass.png',
      points: ['Trading Simulation Competition'],
    },
  ] satisfies ServiceItem[],
  processSteps: [
    {
      num: '01',
      title: 'Discover',
      description:
        'We map your trading background, daily schedule, and capital boundaries to establish a realistic starting baseline.',
      icon: 'discover',
    },
    {
      num: '02',
      title: 'Diagnose',
      description:
        'We inspect your past execution logs to uncover emotional leaks, over-leveraging, and session timing mismatches.',
      icon: 'diagnose',
    },
    {
      num: '03',
      title: 'Strategize',
      description:
        'Together we define clear entry criteria, position sizing math, and hard drawdown guardrails tailored to your goals.',
      icon: 'strategize',
    },
    {
      num: '04',
      title: 'Execute',
      description:
        'Ongoing check-ins and structured journaling keep your trading repeatable across changing market volatility.',
      icon: 'execute',
    },
  ],
  faqs: [
    {
      question: 'Does PAS Consultancy hold or manage client funds?',
      answer:
        'No. PT Pancarona Amerta Strategy provides education and trading consultancy exclusively. We never accept deposits, pool funds, or execute trades on your behalf.',
    },
    {
      question: 'Who are your advisory programs suited for?',
      answer:
        'We work with both developing traders who want a structured, risk-first foundation and experienced participants seeking an objective audit of their trading performance.',
    },
    {
      question: 'Can consultations take place in person in Jakarta?',
      answer:
        'Yes. Private consultations can be scheduled by appointment at our office in Sudirman 7.8 Tower, Level 16, Central Jakarta, or conducted online.',
    },
    {
      question: 'How does PAS Consultancy relate to Sahabat Trader?',
      answer:
        'PT Pancarona Amerta Strategy focuses on private advisory and structured training programs, while Sahabat Trader serves as our retail community and mentorship ecosystem.',
    },
  ] satisfies FaqItem[],
  riskDisclaimer:
    'Foreign exchange trading carries substantial risk of loss and is not suitable for every investor. PT Pancarona Amerta Strategy provides education and consultancy only and does not offer fund management or guaranteed returns.',
} as const;
