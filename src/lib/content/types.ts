export interface SocialLinkEntry {
  id: string;
  name: string;
  url: string;
  handle: string;
}

export type SocialLinkKey =
  | "linkedin"
  | "behance"
  | "fiverr"
  | "instagram"
  | "dribbble"
  | "discord"
  | "twitter"
  | "github";

export type SocialLinksMap = Partial<Record<SocialLinkKey, SocialLinkEntry>>;

export interface SiteConfig {
  ownerName: string;
  shortName: string;
  roleTitle: string;
  location: string;
  locationShort: string;
  timezone: string;
  birthDate: string;
  contactEmail: string;
  bookingUrl: string;
  siteUrl: string;
  applicationName: string;
}

export interface NavRouteContent {
  path: string;
  label: string;
  description: string;
  mobileOrder: number;
}

export interface NavigationContent {
  routes: NavRouteContent[];
  mobileDrawer: {
    menuLabel: string;
    closeLabel: string;
    socialHeading: string;
    availabilityNote: string;
  };
  appBar: {
    boneButtonTitle: string;
    sleepingDogTitle: string;
  };
}

export interface AvailabilityContent {
  statusText: string;
  ctaLabel: string;
  ctaHref: string;
  backgroundImage: string;
  backgroundAlt: string;
}

export interface FooterLink {
  label: string;
  href: string;
  external: boolean;
}

export interface FooterColumn {
  heading: string;
  links: FooterLink[];
}

export interface FooterContent {
  sectionTitle: string;
  goatAvatar: {
    defaultAvatar: string;
    ownerImage: string;
    goatImage: string;
    title: string;
    ariaLabel: string;
  };
  askMe: {
    heading: string;
    designTopics: string[];
    backgroundImage: string;
    inputPlaceholder: string;
    emailPlaceholder: string;
    maxImageSizeMb: number;
    presetChips: string[];
    proceedHintPrefix: string;
    proceedHintKey: string;
    proceedHintSuffix: string;
    bookCallLabel: string;
    knowledgeBase: Array<{
      id: string;
      aliases: string[];
      response: string;
    }>;
    faqResponses: {
      easterEggs: string;
      techStack: string;
      figma: string;
      branding: string;
      graphicDesign: string;
      process: string;
      projects: string;
      availability: string;
      contact: string;
      imageFallback: string;
      defaultFallback: string;
    };
  };
  columns: FooterColumn[];
  bottomBar: {
    ownerLabel: string;
    statusPrefix: string;
    statusBlurredText: string;
  };
}

export interface TextSegment {
  text: string;
  highlight: boolean;
}

export interface ExperienceTimelineItem {
  id: string;
  startDate: string;
  endDate: string;
  title: string;
  subtitle: string;
  description: string;
  videoSrc?: string | null;
  technologies: string[];
}

export interface ResumeExperienceEntry {
  company: string;
  period: string;
  role: string;
  bullets: string[];
  subRoles?: Array<{ title: string; period: string }>;
  tech: string;
}

export interface ExperienceContent {
  sectionTitle: string;
  sectionSubtitle: string;
  timeline: ExperienceTimelineItem[];
  resumeHistory: ResumeExperienceEntry[];
}

export interface SkillRowItem {
  id: string;
  number: string;
  title: string;
  segments: TextSegment[];
}

export interface SkillsContent {
  homeTable: {
    title: string;
    subtitle: string;
    headers: string[];
    items: SkillRowItem[];
  };
  techStackCategories: Array<{
    title: string;
    items: string[];
  }>;
  resumeSkillGroups: Array<{
    category: string;
    items: string;
  }>;
}

export interface EducationContent {
  sectionTitle: string;
  degrees: Array<{
    degree: string;
    period: string | null;
    institution: string | null;
  }>;
  certifications?: Array<{
    title: string;
    issuer: string;
    date: string;
  }>;
}

export interface ReviewEntry {
  id: string;
  code: string;
  name: string;
  role: string;
  avatar: string;
  quote: string;
  rating: number;
  sector: string;
  location: string;
  href?: string | null;
  isLinkOnly?: boolean;
}

export interface TestimonialsContent {
  reviews: ReviewEntry[];
}

export interface RouteSeoEntry {
  title: string;
  description: string;
}

export interface SeoMetadataContent {
  site: {
    title: string;
    description: string;
    applicationName: string;
    authors: Array<{ name: string; url: string }>;
    creator: string;
    publisher: string;
    manifest: string;
    icons: {
      icon: string;
      shortcut: string;
      apple: string;
    };
  };
  routes: {
    home: RouteSeoEntry;
    about: RouteSeoEntry;
    projects: RouteSeoEntry;
    resume: RouteSeoEntry;
    workWithMe: RouteSeoEntry;
    notes: RouteSeoEntry;
    startProject: RouteSeoEntry;
  };
}

export type ProjectContentBlock =
  | {
      id: string;
      type: "text";
      heading: string;
      content: string;
    }
  | {
      id: string;
      type: "gallery";
      heading: string;
      images: Array<{ src: string; alt: string }>;
    };

export interface ProjectContent {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
  tag: string | null;
  featured: boolean;
  order: number;
  thumbnail: string | null;
  coverImage: string | null;
  images: string[];
  embedUrl?: string | null;
  role: string;
  client: string;
  year: string;
  challenge_title: string;
  challenge: string;
  technologies: string[];
  links: {
    live: string | null;
    github: string | null;
  };
  link: string | null;
  sections: ProjectContentBlock[];
  seo: RouteSeoEntry;
}

export type NoteSectionBlock =
  | { type: "callout"; title: string; content: string }
  | { type: "heading"; content: string }
  | { type: "paragraph"; content: string }
  | { type: "quote"; content: string }
  | { type: "list"; items: string[] };

export interface NoteContent {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  tags: string[];
  thumbnail: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  sections: NoteSectionBlock[];
  seo: RouteSeoEntry;
}

export interface HomeIntroBadge {
  socialKey: SocialLinkKey;
  title: string;
  bg?: string;
  gradient?: string;
}

export interface HomeIntroBullet {
  id: string;
  prefix: string;
  underlinedText: string;
  underlinedHrefKey: SocialLinkKey | null;
  trailingLinkText?: string;
  trailingLinkHrefKey?: SocialLinkKey;
  trailingLinkHoverColor?: string;
  highlightLinkText?: string;
  highlightLinkHrefKey?: SocialLinkKey;
  highlightLinkHoverColor?: string;
  middleText?: string;
  suffix?: string;
  badges: HomeIntroBadge[];
}

export interface SnapshotPhotoItem {
  src: string;
  caption: string;
  emoji: string;
  rot: string;
  offset: string;
  brandKey: string;
  badge?: {
    text: string[];
    bgColor: string;
    textColor: string;
  };
}

export interface SnapshotBrandAsset {
  src: string;
  alt: string;
  title: string;
}

export interface SnapshotBrandCollection {
  brandKey: string;
  brandName: string;
  categoryLabel: string;
  description: string;
  images: SnapshotBrandAsset[];
}

export interface FigmaWorkScreenItem {
  id: string;
  title: string;
  description: string;
  src: string;
  alt: string;
  device: "phone" | "desktop";
  category: string;
}

export interface FigmaWorkCategory {
  id: string;
  label: string;
  description: string;
  screens: FigmaWorkScreenItem[];
}

export interface FigmaUserFlowStep {
  id: string;
  step: string;
  title: string;
  description: string;
  categoryId: string;
  screenCount: number;
}

export interface FigmaStateFlowGroup {
  id: string;
  title: string;
  description: string;
  states: Array<{
    label: string;
    caption: string;
    src: string;
    alt: string;
    device: "phone" | "desktop";
  }>;
}

export interface FigmaWorkContent {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  badgeLabel: string;
  periodLabel: string;
  screenCountLabel: string;
  shortDescription: string;
  overview: string;
  role: string;
  timeline: string;
  platformLabel: string;
  deviceType: "phone" | "desktop";
  sourceLinks: {
    figma: string | null;
    behance: string | null;
    liveApp?: string | null;
    liveAppLabel?: string | null;
    prototype?: string | null;
    prototypeLabel?: string | null;
    figmaEmbed?: string | null;
  };
  thumbnail: string;
  previewScreens: string[];
  tools: string[];
  focusAreas: string[];
  highlights: string[];
  userFlows: FigmaUserFlowStep[];
  stateFlows: FigmaStateFlowGroup[];
  screenCategories: FigmaWorkCategory[];
  interactiveScreens: FigmaWorkScreenItem[];
  missingAssetsNote: string | null;
  missingMobileNotice: string | null;
  seo: RouteSeoEntry;
}

export interface ExternalMobileAppWork {
  id: string;
  title: string;
  subtitle: string;
  badgeLabel: string;
  categoryLabel: string;
  description: string;
  liveUrl: string;
  actionLabel: string;
  thumbnail: string | null;
  thumbnails?: string[];
}

export interface FigmaWorksSectionContent {
  sectionTitle: string;
  sectionSubtitle: string;
  exploreLabel: string;
  works: FigmaWorkContent[];
  externalApps?: ExternalMobileAppWork[];
}

export interface PortfolioVersionItem {
  id: string;
  version: string;
  title: string;
  description: string;
  url: string;
  displayUrl: string;
  category: string;
  year: string;
  stats: {
    totalVisitors: string;
    avgSessionTime: string;
    mostVisitedPage: string;
    contactClicked: string;
  };
}

export interface VisitorPassDefaultItem {
  id: string;
  badgeNumber: string;
  firstName: string;
  lastName?: string;
  role: string;
  country: string;
  countryCode: string;
  comment: string;
  frontImage: string;
  backImage: string;
  createdAt: number;
}

export interface PlaylistTrackItem {
  id: string;
  title: string;
  artist: string;
  album: string;
  albumArt: string;
  youtubeId: string;
  durationMs: number;
}

export interface HomePageContent {
  hero: {
    portrait: string;
    portraitAlt: string;
    title: string;
    subtitle: string;
    bio: string;
    introBullets: HomeIntroBullet[];
  };
  featuredProjects: {
    title: string;
    subtitle: string;
    ctaLabel: string;
    ctaHref: string;
    count: number;
  };
  businesses: {
    title: string;
    subtitle: string;
    logos: Array<{ name: string; src: string }>;
    ratingCard: {
      rating: string;
      ratingScale: string;
      note: string;
      summary: string;
      clientsHeading: string;
      avatars: Array<{ src: string; alt: string }>;
      extraCountLabel: string;
      clientsSubtitle: string;
      ctaLabel: string;
      ctaHref: string;
    };
  };
  snapshots: {
    title: string;
    subtitle: string;
    description?: string;
    wallBadgeTop: string;
    wallBadgeBottomTop: string;
    wallBadgeBottomBottom: string;
    captionHint: string;
    photos: SnapshotPhotoItem[];
    brandCollections: Record<string, SnapshotBrandCollection>;
    hiddenBrandKeys?: string[];
  };
  previousPortfolios: {
    title: string;
    subtitle: string;
    versions: PortfolioVersionItem[];
  };
  visitorPass: {
    title: string;
    subtitle: string;
    drawerTitle: string;
    submitLabel: string;
    submittingLabel: string;
    successTitle: string;
    successDescription: string;
    interactionHint: string;
    defaultPasses: VisitorPassDefaultItem[];
  };
  playlist: {
    title: string;
    subtitle: string;
    listPrefix: string;
    tracks: PlaylistTrackItem[];
  };
}

export interface AboutPageContent {
  hero: {
    bannerImage: string;
    bannerAlt: string;
    breadcrumbLabel: string;
    title: string;
    subtitle: string;
    fallbackAge: string;
    paragraphs: string[];
  };
  statistics: Array<{ value: string; label: string }>;
  approach: {
    title: string;
    subtitle: string;
    headers: string[];
    items: Array<{
      id: string;
      number: string;
      title: string;
      segments: TextSegment[];
    }>;
  };
  techStack: {
    title: string;
    subtitle: string;
  };
  personalProjects: {
    title: string;
    subtitle: string;
    headers: string[];
    items: Array<{
      id: string;
      number: string;
      title: string;
      summary: string;
      highlight: string;
      linkLabel: string;
      href: string;
    }>;
  };
  capabilities: {
    title: string;
    subtitle: string;
    headers: string[];
    items: Array<{
      id: string;
      number: string;
      title: string;
      segments: TextSegment[];
    }>;
  };
}

export interface ProjectsPageContent {
  breadcrumbLabel: string;
  title: string;
  subtitle: string;
  detailSection: {
    title: string;
    subtitle: string;
    badgeLabel: string;
    visitLiveLabel: string;
    viewLiveButtonLabel: string;
    previousLabel: string;
    nextLabel: string;
    defaultChallengeTitle: string;
  };
  featuredOrder: string[];
}

export interface ResumePageContent {
  breadcrumbLabel: string;
  title: string;
  subtitle: string;
  downloadPdfLabel: string;
  printableHtmlPath: string;
  name: string;
  roleTitle: string;
  location: string;
  contact: {
    linkedin: { label: string; href: string };
    github: { label: string; href: string };
    website: { label: string; href: string };
    email: { label: string; href: string };
  };
  sectionHeadings: {
    summary: string;
    skills: string;
    experience: string;
    projects: string;
    education: string;
  };
  summary: string;
  projects: Array<{
    title: string;
    bullets: string[];
  }>;
  allProjectsNotePrefix: string;
  allProjectsLinkLabel: string;
  allProjectsHref: string;
}

export interface WorkWithMePageContent {
  hero: {
    bannerImage: string;
    bannerAlt: string;
    line1: string;
    selectableWord1: string;
    middleWord: string;
    selectableWord2: string;
    description: string;
    primaryCta: {
      label: string;
      href: string;
      avatar: string;
      avatarAlt: string;
    };
    secondaryCta: {
      label: string;
      href: string;
    };
    ratingPrefix: string;
    clientAvatars: Array<{ src: string; alt: string }>;
    ratingSuffix: string;
    stats: Array<{ value: string; label: string }>;
  };
  selectedProjects: {
    title: string;
    ctaLabel: string;
    ctaHref: string;
    count: number;
  };
  approach: {
    title: string;
    subtitle: string;
    researchTopics: Array<{
      id: "audience" | "business" | "competitors";
      quote: string;
    }>;
    steps: Array<{
      id: string;
      number: string;
      highlight: string;
      description: string;
    }>;
  };
  mosaic: {
    journeyWords: Array<{ text: string; isBold: boolean }>;
    rows: Array<Array<{ title: string; src: string }>>;
  };
  pricing: {
    title: string;
    subtitle: string;
    startingLabel: string;
    startingPrice: string;
    customCtaPrefix: string;
    customCtaLinkLabel: string;
    customCtaLinkHref: string;
    customCtaSuffix: string;
    services: Array<{
      id: string;
      title: string;
      description: string;
    }>;
  };
}

export interface NotesPageContent {
  breadcrumbLabel: string;
  title: string;
  subtitle: string;
  detailSubtitle: string;
  backButtonLabel: string;
  footerNoteSignoff: string;
  readNextHeading: string;
  viewAllLabel: string;
}

export interface StartProjectPageContent {
  stepLabels: string[];
  step1: {
    heading: string;
    subheading: string;
    projectTypes: Array<{ label: string; desc: string }>;
    customRequestLabel: string;
    customInputPlaceholder: string;
    continueLabel: string;
  };
  step2: {
    heading: string;
    subheading: string;
    emailLabel: string;
    emailPlaceholder: string;
    phoneLabel: string;
    phoneOptionalLabel: string;
    phonePlaceholder: string;
    countrySearchPlaceholder: string;
    countryCodes: Array<{ code: string; country: string; name: string }>;
  };
  step3: {
    heading: string;
    subheading: string;
    timelineLabel: string;
    timelines: string[];
    roleLabel: string;
    companyRoles: string[];
  };
  step4: {
    heading: string;
    subheading: string;
    textareaPlaceholder: string;
    submitLabel: string;
    submittingLabel: string;
  };
  confirmation: {
    heading: string;
    notice: string;
    emailButtonLabel: string;
    callButtonLabel: string;
    homeButtonLabel: string;
  };
  validationMessages: {
    customTopicRequired: string;
    emailRequired: string;
    emailInvalid: string;
  };
  backLabel: string;
  privacyNote: string;
  returnHomeLabel: string;
}
