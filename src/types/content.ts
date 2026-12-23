export interface NavItem {
  label: string;
  path: string;
}

export interface FreelanceTrackItem {
  code: string;
  title: string;
  timeline: string;
  scope: string;
}

export interface ProcessStepItem {
  step: string;
  title: string;
  description: string;
}

export interface AIStudioTool {
  id: string;
  title: string;
  description: string;
}

export interface SiteSectionsContent {
  aiStudio: {
    navLabel: string;
    productName: string;
    heroHeadline: string;
    heroIntro: string;
    missionHeadline: string;
    missionIntro: string;
    collaborationIntro: string;
    collaborationCta: string;
    assessmentHeading: string;
    assessmentDescription: string;
    assessmentCta: string;
    heading: string;
    description: string;
    exploreLabel: string;
    previewHeading: string;
    statusLabel: string;
    interestLabel: string;
    proposalLabel: string;
    tools: AIStudioTool[];
  };
  home: {
    servicesEyebrow: string;
    servicesHeading: string;
    servicesLinkLabel: string;
    freelanceBadge: string;
    freelanceHeading: string;
    freelanceDiscussLabel: string;
    freelanceProposalLabel: string;
    freelanceTracks: FreelanceTrackItem[];
    brandsEyebrow: string;
    brandsHeading: string;
    projectsEyebrow: string;
    projectsHeading: string;
    visionEyebrow: string;
    visionHeading: string;
    visionPrimaryLabel: string;
    visionSecondaryLabel: string;
    ctaEyebrow: string;
    ctaHeading: string;
    ctaDescription: string;
    ctaChatLabel: string;
    ctaBriefLabel: string;
    ctaLinkedinLabel: string;
  };
  about: {
    eyebrow: string;
    headline: string;
    valueHeading: string;
    ctaLabel: string;
    timelineEyebrow: string;
    timelineHeading: string;
  };
  servicesPage: {
    eyebrow: string;
    headline: string;
    description: string;
    processEyebrow: string;
    processHeading: string;
    processSteps: ProcessStepItem[];
    ctaHeading: string;
    ctaDescription: string;
    ctaButtonLabel: string;
  };
  projectsPage: {
    eyebrow: string;
    headline: string;
    description: string;
    searchPlaceholder: string;
  };
  credentialsPage: {
    eyebrow: string;
    headline: string;
    description: string;
  };
  contactPage: {
    eyebrow: string;
    headline: string;
    formHeading: string;
    formDescription: string;
    channelsHeading: string;
    channelsDescription: string;
    engagementHeading: string;
    engagementItems: string[];
  };
  seo: {
    homeTitle: string;
    homeDescription: string;
    homeKeywords: string;
    aboutTitle: string;
    aboutDescription: string;
    servicesTitle: string;
    servicesDescription: string;
    projectsTitle: string;
    projectsDescription: string;
    credentialsTitle: string;
    credentialsDescription: string;
    qsMindsTitle: string;
    qsMindsDescription: string;
    contactTitle: string;
    contactDescription: string;
  };
}

export interface SiteConfig {
  siteName: string;
  siteTitleSuffix: string;
  brandingVersion?: number;
  primaryTagline: string;
  secondaryTagline: string;
  copyrightHolder: string;
  location: string;
  availabilityNotice: string;
  contact: {
    email: string;
    emailNote: string;
    linkedinUrl: string;
    linkedinLabel: string;
    whatsappNumber: string;
    whatsappDisplay: string;
  };
  navigation: NavItem[];
  primaryCta: {
    label: string;
    path: string;
  };
  logo3d?: Logo3DConfig;
  sections?: SiteSectionsContent;
}

export type Logo3DTheme = 'cobalt' | 'cyan' | 'navy' | 'teal';

export type Logo3DSpinSpeed = 'slow' | 'normal' | 'fast';

export interface Logo3DConfig {
  frontText: string;
  backText: string;
  rightText?: string;
  leftText?: string;
  prismFrontText: string;
  prismBackText: string;
  prismLabel: string;
  logoImage?: string;
  theme: Logo3DTheme;
  spinSpeed: Logo3DSpinSpeed;
  showOrbitalRings: boolean;
}

export interface HeroSlideItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  image: string;
  link: string;
}

export interface AchievementStat {
  value: string;
  label: string;
  detail: string;
}

export type TimelineIconKey =
  | 'auto'
  | 'graduation'
  | 'award'
  | 'factory'
  | 'shield'
  | 'building'
  | 'briefcase'
  | 'cpu'
  | 'globe';

export interface TimelineEntry {
  period: string;
  role: string;
  organisation: string;
  description: string;
  highlights: string[];
  icon?: TimelineIconKey;
  logoImage?: string;
}

export interface ProfileData {
  name: string;
  title: string;
  leadershipRole: string;
  education: string;
  location: string;
  availability: string;
  primaryTagline: string;
  secondaryTagline: string;
  heroDescription: string;
  heroAvailabilityLabel?: string;
  heroSpecialties?: string[];
  heroPrimaryCtaLabel?: string;
  heroChatCtaLabel?: string;
  heroSlideshowIntervalMs?: number;
  heroSlides?: HeroSlideItem[];
  portraitImage: string;
  portraitAlt: string;
  cvUrl: string;
  cvLabel: string;
  achievements: AchievementStat[];
  aboutSummary: string[];
  lifestyle?: string;
  socialProfiles?: Array<{ label: string; url: string }>;
  timeline: TimelineEntry[];
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  overview: string;
  capabilities: string[];
}

export type ProjectCategory =
  | 'Industrial Marketing'
  | 'Exhibitions'
  | 'Corporate Branding'
  | 'Product Catalogues'
  | 'Digital Campaigns'
  | 'Business Ventures'
  | 'Academic Projects';

export interface ProjectItem {
  slug: string;
  title: string;
  client: string;
  category: ProjectCategory;
  year: string;
  featured: boolean;
  thumbnail: string;
  visualTheme: string;
  shortDescription: string;
  overview: string;
  objectives: string[];
  responsibilities: string[];
  approach: string;
  deliverables: string[];
  verifiedResults: string[];
  gallery: string[];
  pdfCatalogueUrl: string;
  videoUrl: string;
}

export interface CredentialsData {
  education: Array<{
    id: string;
    degree: string;
    institution: string;
    location: string;
    status: string;
    summary: string;
    certificateFile: string;
  }>;
  certifications: Array<{
    id: string;
    provider: string;
    title: string;
    status: string;
    description: string;
    certificateImage: string;
    certificatePdf: string;
  }>;
  industrialExperience: Array<{
    id: string;
    role: string;
    organisation: string;
    duration: string;
    scope: string;
  }>;
  exhibitions: Array<{
    id: string;
    name: string;
    location: string;
    year: string;
    role: string;
  }>;
  academicAchievements: Array<{
    id: string;
    title: string;
    organisation: string;
    year: string;
    description: string;
  }>;
  entrepreneurship: Array<{
    id: string;
    title: string;
    period: string;
    description: string;
  }>;
}

export interface MarketedBrandItem {
  id: string;
  name: string;
  sector: string;
  scope: string;
  logo: string;
  website?: string;
}

export interface BusinessPartnerItem {
  id: string;
  name: string;
  sector: string;
  relationship: string;
  logo: string;
  website?: string;
}

export interface TrustedLogoItem {
  id: string;
  name: string;
  logo: string;
  website?: string;
  introduction?: string;
}

export interface VisionaryMindItem {
  id: string;
  name: string;
  role: string;
  domain: string;
  introduction: string;
  portraitImage: string;
  linkedinUrl: string;
  initials?: string;
}

export interface QsMindsContact {
  email: string;
  linkedinUrl: string;
  linkedinLabel: string;
  whatsappNumber: string;
  whatsappDisplay: string;
  instagramUrl?: string;
  facebookUrl?: string;
  websiteUrl?: string;
}

export interface PartnersData {
  qsMinds: {
    heading: string;
    established: string;
    founder: string;
    founderTitle: string;
    founderImage?: string;
    summary: string;
    vision: string;
    heroVideoUrl?: string;
    contact?: QsMindsContact;
    visionaryMinds?: VisionaryMindItem[];
    areasOfExpertise: Array<{
      title: string;
      description: string;
    }>;
    executionModel: Array<{
      step: string;
      title: string;
      description: string;
    }>;
  };
  trustedByHeading?: string;
  trustedLogos?: TrustedLogoItem[];
  marketedBrands?: MarketedBrandItem[];
  businessPartnerNetwork: BusinessPartnerItem[];
}

