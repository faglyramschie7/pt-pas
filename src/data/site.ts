export interface ServiceItem {
  id: string;
  title: string;
  summary: string;
  details: string;
  image: string;
  imageAlt: string;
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
  shortAddress: 'Sudirman 7.8 Tower, Level 16, Jl. Jend. Sudirman Kav. 7-8, Jakarta',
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
      'Alongside our private consultancy practice, PT Pancarona Amerta Strategy operates Sahabat Trader—an educational community and mentorship platform for retail traders across Indonesia.',
  },
  navigation: [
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
      id: 'education',
      title: 'Market Foundations & Execution',
      summary:
        'A structured curriculum covering macro drivers, session liquidity, and objective risk sizing before capital is placed at risk.',
      details:
        'Built for traders who want a coherent analytical framework rather than piecing together fragmented strategies online. Conducted in small Jakarta cohorts or privately online.',
      image: '/images/education-workshop.jpg',
      imageAlt: 'Private forex education workshop in a sunlit Jakarta boardroom',
      points: [
        'Central-bank policy, interest-rate expectations & currency drivers',
        'Multi-session market structure across Asian, London, and New York hours',
        'Position sizing formulas and structured trade journaling',
      ],
    },
    {
      id: 'consultancy',
      title: 'Private One-on-One Advisory',
      summary:
        'Confidential review of your trading history to isolate recurring drawdowns, refine entry criteria, and establish clear daily rules.',
      details:
        'We examine your actual execution record, risk tolerance, and available trading hours to design a disciplined workflow you can sustain consistently.',
      image: '/images/service-advisory.jpg',
      imageAlt: 'Advisor reviewing trading execution report with a private client in Jakarta',
      points: [
        'Diagnostic audit of historical trade logs and expectancy',
        'Tailored daily and weekly drawdown limits for your account size',
        'Scheduled review checkpoints to keep execution accountable',
      ],
    },
    {
      id: 'advanced-strategies',
      title: 'Portfolio & Event-Risk Strategy',
      summary:
        'Cross-pair correlation controls, macro-catalyst protocols, and systematic testing built for experienced traders.',
      details:
        'Designed for active market participants looking to manage correlated currency exposure and tighten execution around high-impact economic releases.',
      image: '/images/service-portfolio.jpg',
      imageAlt: 'Senior market strategist reviewing macroeconomic briefs at dusk in Jakarta',
      points: [
        'Aggregate USD and correlated currency exposure caps',
        'Execution rules around major central-bank and macro releases',
        'Backtesting and forward-testing validation frameworks',
      ],
    },
  ] satisfies ServiceItem[],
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
  ] satisfies FaqItem[],
  riskDisclaimer:
    'Foreign exchange trading carries substantial risk of loss and is not suitable for every investor. PT Pancarona Amerta Strategy provides education and consultancy only and does not offer fund management or guaranteed returns.',
} as const;
