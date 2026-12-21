export type LanguageCode = 'en' | 'om' | 'am';

export type PracticeCategoryKey =
  | 'civil'
  | 'commercial'
  | 'family'
  | 'labor'
  | 'property'
  | 'criminal'
  | 'contracts';

export interface PracticeItem {
  id: PracticeCategoryKey;
  title: string;
  subtitle: string;
  summary: string;
  scopeItems: string[];
  placeholderNote: string;
}

export interface CaseStudyItem {
  id: string;
  category: PracticeCategoryKey;
  categoryLabel: string;
  image: string;
  imageAlt: string;
  title: string;
  legalIssue: string;
  background: string;
  approach: string;
  outcome: string;
  demoStatement: string;
}

export interface TeamPlaceholderItem {
  id: string;
  initialsLabel: string;
  namePlaceholder: string;
  rolePlaceholder: string;
  credentialsPlaceholder: string;
  focusPlaceholder: string;
  languagesPlaceholder: string;
  sampleNotice: string;
}

export interface ArticlePlaceholderItem {
  id: string;
  category: PracticeCategoryKey | 'general';
  categoryLabel: string;
  readTime: string;
  titlePlaceholder: string;
  datePlaceholder: string;
  authorPlaceholder: string;
  summaryPlaceholder: string;
  bodyParagraphs: string[];
  keyTakeaways: string[];
  disclaimer: string;
}

export interface DemoNoticeSchema {
  badge: string;
  heading: string;
  paragraphs: string[];
  shortFooterNotice: string;
  contactWarningTitle: string;
  contactWarningBody: string;
  dismissLabel: string;
  agencyAttribution: string;
  agencyCardTitle: string;
  agencyCardBody: string;
  agencyCallLabel: string;
  agencyWhatsappLabel: string;
  agencyWebsiteLabel: string;
  agencyWebsiteShortLabel: string;
  agencyBadge: string;
}

export interface CustomizerSchema {
  openButton: string;
  openButtonActive: string;
  title: string;
  subtitle: string;
  viewModeLabel: string;
  viewModeCustom: string;
  viewModeOriginal: string;
  showingOriginalBanner: string;
  nameLabel: string;
  namePlaceholder: string;
  subtitleLabel: string;
  subtitlePlaceholder: string;
  mottoLabel: string;
  mottoPlaceholder: string;
  locationLabel: string;
  locationPlaceholder: string;
  logoLabel: string;
  logoUploadCta: string;
  logoRemoveCta: string;
  logoHint: string;
  logoErrorType: string;
  logoErrorSize: string;
  storageWarning: string;
  uploadedLogoAlt: string;
  colorSectionLabel: string;
  colorCustomLabel: string;
  primaryColorLabel: string;
  accentColorLabel: string;
  colorResetButton: string;
  colorPresets: {
    'navy-gold': string;
    'emerald-gold': string;
    'burgundy-gold': string;
    'slate-copper': string;
    'royal-silver': string;
    'teal-brass': string;
  };
  privacyNote: string;
  resetButton: string;
  doneButton: string;
}

export interface TranslationSchema {
  langMeta: {
    code: LanguageCode;
    shortLabel: string;
    fullName: string;
  };
  brand: {
    name: string;
    subTitle: string;
    motto: string;
    location: string;
  };
  customizer: CustomizerSchema;
  demoNotice: DemoNoticeSchema;
  nav: {
    home: string;
    about: string;
    services: string;
    cases: string;
    team: string;
    articles: string;
    contact: string;
    menuOpen: string;
    menuClose: string;
    languageLabel: string;
    primaryNavLabel: string;
    mobileNavLabel: string;
    breadcrumbLabel: string;
  };
  hero: {
    demoEyebrow: string;
    titleTop: string;
    titleBottom: string;
    motto: string;
    subtitle: string;
    cta: string;
    secondaryCta: string;
  };
  trustPillars: {
    professional: string;
    integrity: string;
    clientFocused: string;
    justiceForAll: string;
  };
  homeOverview: {
    sectionTitle: string;
    sectionSubtitle: string;
    localHeading: string;
    localBody: string;
    learnMoreAbout: string;
    practiceHeading: string;
    practiceSubheading: string;
    viewAllServices: string;
    casesHeading: string;
    casesSubheading: string;
    viewAllCases: string;
    fictionalCaseLabel: string;
    consultationBannerTitle: string;
    consultationBannerBody: string;
    consultationBannerCta: string;
  };
  about: {
    pageTitle: string;
    pageSubtitle: string;
    profileLabel: string;
    profileTitle: string;
    profileBody: string;
    missionTitle: string;
    missionBody: string;
    visionTitle: string;
    visionBody: string;
    valuesTitle: string;
    valuesList: { title: string; description: string }[];
    historySectionTitle: string;
    historyPlaceholderNotice: string;
    historyPlaceholderBody: string;
    credentialsTitle: string;
    credentialsPlaceholderBody: string;
    presenceTitle: string;
    presenceBody: string;
  };
  services: {
    pageTitle: string;
    pageSubtitle: string;
    filterAll: string;
    placeholderBanner: string;
    scopeHeading: string;
    confirmationNote: string;
    inquireCta: string;
    items: PracticeItem[];
  };
  cases: {
    pageTitle: string;
    pageSubtitle: string;
    demoBanner: string;
    filterAll: string;
    readCaseCta: string;
    closeCaseCta: string;
    issueLabel: string;
    backgroundLabel: string;
    approachLabel: string;
    outcomeLabel: string;
    fictionalTag: string;
    inquireSimilarCta: string;
    items: CaseStudyItem[];
  };
  team: {
    pageTitle: string;
    pageSubtitle: string;
    placeholderNotice: string;
    credentialsLabel: string;
    focusLabel: string;
    languagesLabel: string;
    contactTeamCta: string;
    members: TeamPlaceholderItem[];
  };
  articles: {
    pageTitle: string;
    pageSubtitle: string;
    placeholderNotice: string;
    searchPlaceholder: string;
    searchLabel: string;
    clearSearch: string;
    noResults: string;
    filterAll: string;
    readArticle: string;
    backToArticles: string;
    keyTakeawaysHeading: string;
    relatedHeading: string;
    publishedLabel: string;
    authorLabel: string;
    items: ArticlePlaceholderItem[];
  };
  contact: {
    pageTitle: string;
    pageSubtitle: string;
    demoSectionBadge: string;
    formTitle: string;
    formSubtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    practiceLabel: string;
    practiceOptions: { value: string; label: string }[];
    preferredLangLabel: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitButton: string;
    submittingLabel: string;
    validationNameRequired: string;
    validationContactRequired: string;
    validationEmailInvalid: string;
    validationMessageRequired: string;
    successTitle: string;
    successBody: string;
    successDemoNote: string;
    sendAnother: string;
    officeTitle: string;
    officeNotice: string;
    addressLabel: string;
    addressPlaceholder: string;
    phoneOfficeLabel: string;
    phoneOfficePlaceholder: string;
    emailOfficeLabel: string;
    emailOfficePlaceholder: string;
    hoursLabel: string;
    hoursPlaceholder: string;
    cityLabel: string;
    cityValue: string;
  };
  footer: {
    description: string;
    quickLinksTitle: string;
    practiceAreasTitle: string;
    officeTitle: string;
    copyright: string;
    demoPreviewSuffix: string;
    disclaimer: string;
  };
}
