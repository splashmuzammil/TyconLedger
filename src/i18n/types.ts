import { PlatformOption } from '../data/siteData';

export type LanguageCode = 'en' | 'es' | 'ar' | 'fr' | 'de' | 'zh' | 'ur';

export interface LanguageMeta {
  code: LanguageCode;
  nativeName: string;
  englishName: string;
  dir: 'ltr' | 'rtl';
  localeTag: string;
}

export const SUPPORTED_LANGUAGES: LanguageMeta[] = [
  { code: 'en', nativeName: 'English', englishName: 'English', dir: 'ltr', localeTag: 'en-US' },
  { code: 'es', nativeName: 'Español', englishName: 'Spanish', dir: 'ltr', localeTag: 'es-ES' },
  { code: 'ar', nativeName: 'العربية', englishName: 'Arabic', dir: 'rtl', localeTag: 'ar-AE' },
  { code: 'fr', nativeName: 'Français', englishName: 'French', dir: 'ltr', localeTag: 'fr-FR' },
  { code: 'de', nativeName: 'Deutsch', englishName: 'German', dir: 'ltr', localeTag: 'de-DE' },
  { code: 'zh', nativeName: '中文', englishName: 'Chinese', dir: 'ltr', localeTag: 'zh-CN' },
  { code: 'ur', nativeName: 'اردو', englishName: 'Urdu', dir: 'rtl', localeTag: 'ur-PK' },
];

export interface LocalizedService {
  index: string;
  id: string;
  title: string;
  priceAnchor: string;
  billingNote: string;
  spanClass: string;
  description: string;
  deliverables: string[];
  defaultPlatform: PlatformOption;
  estimatedMonthly: number;
  estimatedOneTime: number;
}

export interface LocalizedSegment {
  id: 'smb' | 'ecommerce' | 'non-us-llc';
  label: string;
  headline: string;
  summary: string;
  bullets: string[];
  typicalStack: string;
}

export interface LocalizedPlatformWorkflow {
  id: 'qbo' | 'qbd' | 'ecosystem';
  label: string;
  headline: string;
  lead: string;
  steps: { title: string; detail: string }[];
  caption: string;
}

export interface LocalizedPricingTier {
  id: string;
  name: string;
  price: number;
  kicker?: string;
  transactions: string;
  accounts: string;
  description: string;
  features: string[];
  highlighted?: boolean;
}

export interface LocalizedCaseStudy {
  metric: string;
  context: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  platform: string;
}

export interface SiteCopy {
  meta: {
    title: string;
    description: string;
  };
  languageSwitcher: {
    ariaLabel: string;
    label: string;
  };
  nav: {
    services: string;
    platforms: string;
    deliverables: string;
    pricing: string;
    faq: string;
    cta: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    kickerParts: [string, string, string];
    headline: string;
    subhead: string;
    primaryCta: string;
    secondaryCta: string;
    ecosystemLabel: string;
    ecosystemItems: string[];
    imageAlt: string;
    imageFallback: string;
    imageKicker: string;
    imageCaption: string;
    metrics: { value: string; label: string }[];
  };
  services: {
    kicker: string;
    heading: string;
    intro: string;
    fixedScopeNote: string;
    inquireCta: string;
    items: LocalizedService[];
    audienceKicker: string;
    audienceHeading: string;
    typicalStackLabel: string;
    segments: LocalizedSegment[];
  };
  platforms: {
    kicker: string;
    heading: string;
    intro: string;
    imageAlt: string;
    imageFallback: string;
    workflows: LocalizedPlatformWorkflow[];
  };
  deliverables: {
    kicker: string;
    heading: string;
    intro: string;
    tabs: {
      pnl: string;
      payouts: string;
      cpaPack: string;
    };
    pnl: {
      title: string;
      subtitle: string;
      status: string;
      colCategory: string;
      colCurrent: string;
      colPrior: string;
      colChange: string;
      rows: { label: string; current: string; prior: string; change: string; bold: boolean }[];
      notePrefix: string;
      noteBody: string;
    };
    payouts: {
      title: string;
      subtitle: string;
      status: string;
      colComponent: string;
      colMapping: string;
      colAmount: string;
      rows: { line: string; account: string; amount: string }[];
      notePrefix: string;
      noteBody: string;
    };
    cpaPack: {
      title: string;
      subtitle: string;
      status: string;
      includedLabel: string;
      items: { code: string; title: string; scope: string }[];
    };
    outcomesKicker: string;
    outcomesHeading: string;
    caseStudies: LocalizedCaseStudy[];
  };
  pricing: {
    kicker: string;
    heading: string;
    intro: string;
    perMonth: string;
    selectPlanPrefix: string;
    selectPlanSuffix: string;
    tiers: LocalizedPricingTier[];
    estimator: {
      kicker: string;
      heading: string;
      step1: string;
      platformLabels: Record<PlatformOption, string>;
      step2: string;
      perMonthUnit: string;
      step3: string;
      accountSingular: string;
      accountPlural: string;
      step4: string;
      addonEcommerce: string;
      addonPayroll: string;
      addonForm5472: string;
      step5: string;
      upToDate: string;
      monthBehindSingular: string;
      monthBehindPlural: string;
      outputKicker: string;
      recommendedPrefix: string;
      planWord: string;
      estimatedMonthlyLabel: string;
      configLabel: string;
      volumeLabel: string;
      txShort: string;
      acctsShort: string;
      migrationLineLabel: string;
      oneTimeSuffix: string;
      catchupLineSuffix: string;
      noOneTimeLabel: string;
      lockCta: string;
      disclaimer: string;
      customEstimateSource: string;
      requestedServicePrefix: string;
      selectedPlanPrefix: string;
    };
    comparison: {
      kicker: string;
      heading: string;
      colFactor: string;
      colTycon: string;
      colInHouse: string;
      colHourlyCpa: string;
      colDiy: string;
      rows: {
        dimension: string;
        tycon: string;
        inHouse: string;
        hourlyCpa: string;
        diy: string;
      }[];
    };
  };
  security: {
    onboardingKicker: string;
    onboardingHeading: string;
    onboardingIntro: string;
    onboardingSteps: { index: string; title: string; timing: string; detail: string }[];
    securityKicker: string;
    securityHeading: string;
    securityIntro: string;
    controls: { title: string; detail: string }[];
    leadershipKicker: string;
    leadershipHeading: string;
    leadershipParagraphs: string[];
    principalName: string;
    principalRole: string;
    principalAlt: string;
    principalCta: string;
  };
  faq: {
    kicker: string;
    heading: string;
    intro: string;
    items: { question: string; answer: string }[];
  };
  finalCta: {
    kicker: string;
    heading: string;
    body: string;
    button: string;
    emailPrompt: string;
  };
  footer: {
    summary: string;
    navTitle: string;
    practicesTitle: string;
    practices: string[];
    contactTitle: string;
    hours: string;
    remoteTag: string;
    copyright: string;
    legalNotice: string;
  };
  booking: {
    titleForm: string;
    titleSubmitted: string;
    subtitleForm: string;
    subtitleSubmitted: string;
    closeAria: string;
    attachedScopeLabel: string;
    selectWindowLabel: string;
    fieldName: string;
    placeholderName: string;
    fieldEmail: string;
    placeholderEmail: string;
    fieldCompany: string;
    placeholderCompany: string;
    fieldPlatform: string;
    platformOptions: Record<PlatformOption, string>;
    fieldNotes: string;
    optionalTag: string;
    placeholderNotes: string;
    confidentialNote: string;
    submitCta: string;
    errName: string;
    errEmail: string;
    errCompany: string;
    reservedPrefix: string;
    atWord: string;
    confirmBodyPreEmail: string;
    confirmBodyMid: string;
    confirmBodyPost: string;
    summaryContact: string;
    summaryPlatform: string;
    summaryMonthly: string;
    summaryOneTime: string;
    copySummary: string;
    copiedSummary: string;
    doneCta: string;
  };
}
