import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import defaultProfile from '../data/profile.json';
import defaultProjects from '../data/projects.json';
import defaultServices from '../data/services.json';
import defaultCredentials from '../data/credentials.json';
import defaultPartners from '../data/partners.json';
import defaultSiteConfig from '../data/siteConfig.json';
import {
  loadSiteContentFromFirestore,
  saveSiteContentToFirestore,
  subscribeSiteContentFromFirestore,
} from '../lib/firebaseDb';
import { getOwnerIdToken } from '../lib/workspaceAuth';
import type {
  CredentialsData,
  PartnersData,
  ProfileData,
  ProjectItem,
  ServiceItem,
  SiteConfig,
  SiteSectionsContent,
} from '../types/content';

export interface SiteContentBundle {
  profile: ProfileData;
  projects: ProjectItem[];
  services: ServiceItem[];
  credentials: CredentialsData;
  partners: PartnersData;
  siteConfig: SiteConfig;
}

const STORAGE_KEY = 'hy_portfolio_content_overrides_v1';
const LIVE_CACHE_KEY = 'hy_portfolio_live_cache_v3';

function mergeSections(
  incoming: Partial<SiteSectionsContent> | undefined,
  defaults: SiteSectionsContent
): SiteSectionsContent {
  return {
    aiStudio: {
      ...defaults.aiStudio,
      ...(incoming?.aiStudio || {}),
      tools: Array.isArray(incoming?.aiStudio?.tools)
        ? incoming.aiStudio.tools
        : defaults.aiStudio.tools,
    },
    home: {
      ...defaults.home,
      ...(incoming?.home || {}),
      freelanceTracks:
        incoming?.home?.freelanceTracks &&
        incoming.home.freelanceTracks.length > 0
          ? incoming.home.freelanceTracks
          : defaults.home.freelanceTracks,
    },
    about: {
      ...defaults.about,
      ...(incoming?.about || {}),
    },
    servicesPage: {
      ...defaults.servicesPage,
      ...(incoming?.servicesPage || {}),
      processSteps:
        incoming?.servicesPage?.processSteps &&
        incoming.servicesPage.processSteps.length > 0
          ? incoming.servicesPage.processSteps
          : defaults.servicesPage.processSteps,
    },
    projectsPage: {
      ...defaults.projectsPage,
      ...(incoming?.projectsPage || {}),
    },
    credentialsPage: {
      ...defaults.credentialsPage,
      ...(incoming?.credentialsPage || {}),
    },
    contactPage: {
      ...defaults.contactPage,
      ...(incoming?.contactPage || {}),
      engagementItems:
        incoming?.contactPage?.engagementItems &&
        incoming.contactPage.engagementItems.length > 0
          ? incoming.contactPage.engagementItems
          : defaults.contactPage.engagementItems,
    },
    seo: {
      ...defaults.seo,
      ...(incoming?.seo || {}),
    },
  };
}

function sanitizePublicSiteConfig(config: SiteConfig): SiteConfig {
  const defaultConfig = defaultSiteConfig as SiteConfig;
  const isLegacyDefaultName =
    !config.brandingVersion && config.siteName === 'Hassaan Yasir';
  return {
    ...defaultConfig,
    ...config,
    contact: {
      ...defaultConfig.contact,
      ...(config.contact || {}),
    },
    primaryCta: {
      ...defaultConfig.primaryCta,
      ...(config.primaryCta || {}),
    },
    siteName: isLegacyDefaultName
      ? defaultConfig.siteName
      : config.siteName || defaultConfig.siteName,
    siteTitleSuffix:
      !config.brandingVersion &&
      config.siteTitleSuffix === 'Hassaan Yasir — Industrial Marketing Consultant'
        ? defaultConfig.siteTitleSuffix
        : config.siteTitleSuffix || defaultConfig.siteTitleSuffix,
    brandingVersion: config.brandingVersion ?? 2,
    navigation: (config.navigation || defaultConfig.navigation).filter(
      (item) =>
        item.path !== '/workspace' &&
        item.path !== '/studio' &&
        item.path !== '/qs-minds'
    ),
    logo3d: {
      ...defaultConfig.logo3d!,
      ...(config.logo3d || {}),
    },
    sections: mergeSections(config.sections, defaultConfig.sections!),
  };
}

const DEFAULT_BUNDLE: SiteContentBundle = {
  profile: defaultProfile as ProfileData,
  projects: defaultProjects as ProjectItem[],
  services: defaultServices as ServiceItem[],
  credentials: defaultCredentials as CredentialsData,
  partners: defaultPartners as PartnersData,
  siteConfig: sanitizePublicSiteConfig(defaultSiteConfig as SiteConfig),
};

interface SiteContentContextValue {
  content: SiteContentBundle;
  isInitialLoading: boolean;
  hasCustomEdits: boolean;
  hasUnsavedServerChanges: boolean;
  lastSavedAt: string | null;
  updateProfile: (profile: ProfileData) => void;
  updateProjects: (projects: ProjectItem[]) => void;
  updateServices: (services: ServiceItem[]) => void;
  updateCredentials: (credentials: CredentialsData) => void;
  updatePartners: (partners: PartnersData) => void;
  updateSiteConfig: (siteConfig: SiteConfig) => void;
  saveToServer: (token?: string | null) => Promise<string>;
  resetToDefaults: () => void;
}

const SiteContentContext = createContext<SiteContentContextValue | null>(null);

function normalizeBundle(
  partial: Partial<SiteContentBundle>
): SiteContentBundle {
  const rawProfile = partial.profile ?? DEFAULT_BUNDLE.profile;
  const rawPartners = partial.partners ?? DEFAULT_BUNDLE.partners;
  return {
    profile: {
      ...DEFAULT_BUNDLE.profile,
      ...rawProfile,
      heroAvailabilityLabel:
        rawProfile.heroAvailabilityLabel ??
        DEFAULT_BUNDLE.profile.heroAvailabilityLabel,
      heroSpecialties:
        rawProfile.heroSpecialties && rawProfile.heroSpecialties.length > 0
          ? rawProfile.heroSpecialties
          : DEFAULT_BUNDLE.profile.heroSpecialties,
      heroPrimaryCtaLabel:
        rawProfile.heroPrimaryCtaLabel ??
        DEFAULT_BUNDLE.profile.heroPrimaryCtaLabel,
      heroChatCtaLabel:
        rawProfile.heroChatCtaLabel ?? DEFAULT_BUNDLE.profile.heroChatCtaLabel,
      heroSlideshowIntervalMs:
        rawProfile.heroSlideshowIntervalMs ??
        DEFAULT_BUNDLE.profile.heroSlideshowIntervalMs,
      heroSlides:
        rawProfile.heroSlides && rawProfile.heroSlides.length > 0
          ? rawProfile.heroSlides
          : DEFAULT_BUNDLE.profile.heroSlides,
    },
    projects: partial.projects ?? DEFAULT_BUNDLE.projects,
    services: partial.services ?? DEFAULT_BUNDLE.services,
    credentials: partial.credentials ?? DEFAULT_BUNDLE.credentials,
    partners: {
      ...DEFAULT_BUNDLE.partners,
      ...rawPartners,
      trustedByHeading:
        rawPartners.trustedByHeading ?? DEFAULT_BUNDLE.partners.trustedByHeading,
      trustedLogos:
        rawPartners.trustedLogos && rawPartners.trustedLogos.length > 0
          ? rawPartners.trustedLogos
          : DEFAULT_BUNDLE.partners.trustedLogos,
      qsMinds: {
        ...DEFAULT_BUNDLE.partners.qsMinds,
        ...(rawPartners.qsMinds || {}),
        contact: {
          ...DEFAULT_BUNDLE.partners.qsMinds.contact!,
          ...(rawPartners.qsMinds?.contact || {}),
        },
        visionaryMinds:
          rawPartners.qsMinds?.visionaryMinds &&
          rawPartners.qsMinds.visionaryMinds.length > 0
            ? rawPartners.qsMinds.visionaryMinds
            : DEFAULT_BUNDLE.partners.qsMinds.visionaryMinds,
      },
      marketedBrands:
        rawPartners.marketedBrands && rawPartners.marketedBrands.length > 0
          ? rawPartners.marketedBrands
          : DEFAULT_BUNDLE.partners.marketedBrands,
      businessPartnerNetwork:
        rawPartners.businessPartnerNetwork ??
        DEFAULT_BUNDLE.partners.businessPartnerNetwork,
    },
    siteConfig: sanitizePublicSiteConfig(
      partial.siteConfig ?? DEFAULT_BUNDLE.siteConfig
    ),
  };
}

function saveLiveCache(bundle: SiteContentBundle) {
  try {
    localStorage.setItem(LIVE_CACHE_KEY, JSON.stringify(bundle));
  } catch {
    // Ignore quota errors if embedded media exceeds browser localStorage limit
  }
}

function loadInitialState(): {
  bundle: SiteContentBundle;
  customized: boolean;
  hasInstantCache: boolean;
} {
  try {
    const draftRaw = localStorage.getItem(STORAGE_KEY);
    if (draftRaw) {
      const parsed = JSON.parse(draftRaw) as Partial<SiteContentBundle>;
      return {
        bundle: normalizeBundle(parsed),
        customized: true,
        hasInstantCache: true,
      };
    }

    const cacheRaw = localStorage.getItem(LIVE_CACHE_KEY);
    if (cacheRaw) {
      const parsed = JSON.parse(cacheRaw) as Partial<SiteContentBundle>;
      return {
        bundle: normalizeBundle(parsed),
        customized: false,
        hasInstantCache: true,
      };
    }
  } catch {
    // Ignore corrupted storage entries
  }

  return {
    bundle: DEFAULT_BUNDLE,
    customized: false,
    hasInstantCache: false,
  };
}

async function fetchRemoteContent(): Promise<SiteContentBundle> {
  const [serverResult, cloudResult] = await Promise.allSettled([
    fetch('/api/content', { cache: 'no-store' }).then((res) =>
      res.ok ? (res.json() as Promise<Partial<SiteContentBundle>>) : {}
    ),
    loadSiteContentFromFirestore(),
  ]);

  const serverBundle =
    serverResult.status === 'fulfilled' ? serverResult.value : {};
  const cloudBundle =
    cloudResult.status === 'fulfilled' ? cloudResult.value : {};

  if (cloudResult.status === 'rejected') {
    console.warn('Firestore content load skipped:', cloudResult.reason);
  }

  return normalizeBundle({
    ...serverBundle,
    ...cloudBundle,
  });
}

export function SiteContentProvider({ children }: { children: ReactNode }) {
  const initial = loadInitialState();
  const [content, setContent] = useState<SiteContentBundle>(initial.bundle);
  const [isInitialLoading, setIsInitialLoading] = useState<boolean>(
    !initial.hasInstantCache
  );
  const [hasCustomEdits, setHasCustomEdits] = useState<boolean>(
    initial.customized
  );
  const [hasUnsavedServerChanges, setHasUnsavedServerChanges] = useState<boolean>(
    initial.customized
  );
  const [lastSavedAt, setLastSavedAt] = useState<string | null>(null);

  useEffect(() => {
    if (hasCustomEdits) {
      setIsInitialLoading(false);
      return;
    }

    let cancelled = false;
    let baseRemote: Partial<SiteContentBundle> = {};

    const timeoutId = window.setTimeout(() => {
      if (!cancelled) {
        setIsInitialLoading(false);
      }
    }, 4000);

    void fetchRemoteContent()
      .then((remoteBundle) => {
        if (!cancelled) {
          baseRemote = remoteBundle;
          setContent(remoteBundle);
          saveLiveCache(remoteBundle);
        }
      })
      .finally(() => {
        window.clearTimeout(timeoutId);
        if (!cancelled) {
          setIsInitialLoading(false);
        }
      });

    const unsubRealtime = subscribeSiteContentFromFirestore((cloudPartial) => {
      if (cancelled || Object.keys(cloudPartial).length === 0) return;
      setContent((prev) => {
        const next = normalizeBundle({
          ...prev,
          ...baseRemote,
          ...cloudPartial,
        });
        saveLiveCache(next);
        return next;
      });
    });

    return () => {
      cancelled = true;
      window.clearTimeout(timeoutId);
      unsubRealtime();
    };
  }, [hasCustomEdits]);

  useEffect(() => {
    if (!hasCustomEdits) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(content));
    } catch (err) {
      console.warn('Unable to cache full draft to browser storage:', err);
    }
  }, [content, hasCustomEdits]);

  const updateProfile = useCallback((profile: ProfileData) => {
    setHasCustomEdits(true);
    setHasUnsavedServerChanges(true);
    setContent((prev) => ({ ...prev, profile }));
  }, []);

  const updateProjects = useCallback((projects: ProjectItem[]) => {
    setHasCustomEdits(true);
    setHasUnsavedServerChanges(true);
    setContent((prev) => ({ ...prev, projects }));
  }, []);

  const updateServices = useCallback((services: ServiceItem[]) => {
    setHasCustomEdits(true);
    setHasUnsavedServerChanges(true);
    setContent((prev) => ({ ...prev, services }));
  }, []);

  const updateCredentials = useCallback((credentials: CredentialsData) => {
    setHasCustomEdits(true);
    setHasUnsavedServerChanges(true);
    setContent((prev) => ({ ...prev, credentials }));
  }, []);

  const updatePartners = useCallback((partners: PartnersData) => {
    setHasCustomEdits(true);
    setHasUnsavedServerChanges(true);
    setContent((prev) => ({ ...prev, partners }));
  }, []);

  const updateSiteConfig = useCallback((siteConfig: SiteConfig) => {
    setHasCustomEdits(true);
    setHasUnsavedServerChanges(true);
    setContent((prev) => ({
      ...prev,
      siteConfig: sanitizePublicSiteConfig(siteConfig),
    }));
  }, []);

  const saveToServer = useCallback(
    async (token?: string | null): Promise<string> => {
      const sanitizedBundle = normalizeBundle(content);

      await saveSiteContentToFirestore(sanitizedBundle);
      saveLiveCache(sanitizedBundle);

      const bearerToken = token || (await getOwnerIdToken());
      if (bearerToken) {
        try {
          await fetch('/api/content', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${bearerToken}`,
            },
            body: JSON.stringify(sanitizedBundle),
          });
        } catch {
          // Non-fatal: Firestore is the authoritative live store
        }
      }

      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {
        // ignore
      }

      const timestamp = new Date().toISOString();
      setContent(sanitizedBundle);
      setHasCustomEdits(false);
      setHasUnsavedServerChanges(false);
      setLastSavedAt(timestamp);
      return timestamp;
    },
    [content]
  );

  const resetToDefaults = useCallback(() => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore storage errors
    }
    setHasCustomEdits(false);
    setHasUnsavedServerChanges(false);
    void fetchRemoteContent()
      .then((remoteBundle) => {
        setContent(remoteBundle);
        saveLiveCache(remoteBundle);
      })
      .catch(() => {
        setContent(DEFAULT_BUNDLE);
      });
  }, []);

  return (
    <SiteContentContext.Provider
      value={{
        content,
        isInitialLoading,
        hasCustomEdits,
        hasUnsavedServerChanges,
        lastSavedAt,
        updateProfile,
        updateProjects,
        updateServices,
        updateCredentials,
        updatePartners,
        updateSiteConfig,
        saveToServer,
        resetToDefaults,
      }}
    >
      {children}
    </SiteContentContext.Provider>
  );
}

export function useSiteContent() {
  const ctx = useContext(SiteContentContext);
  if (!ctx) {
    throw new Error('useSiteContent must be used inside SiteContentProvider');
  }
  return ctx;
}
