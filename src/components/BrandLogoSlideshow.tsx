import { useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowUpRight, Pause, Play } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';
import { sanitizeSafeUrl } from '../lib/mediaUtils';

type SlideshowMode = 'marketed' | 'partners' | 'all';

interface LogoCardItem {
  key: string;
  badge: string;
  badgeTone: 'navy' | 'blue';
  name: string;
  sector: string;
  description: string;
  logo: string;
  website?: string;
}

interface BrandLogoSlideshowProps {
  filterMode?: SlideshowMode;
  showTabs?: boolean;
  eyebrow?: string;
  heading?: string;
  fadeSurface?: 'white' | 'slate';
}

function getMonogram(name: string): string {
  const words = name
    .replace(/[^a-zA-Z0-9\s]/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (words.length === 0) return 'CO';
  if (words.length === 1) return words[0].slice(0, 3).toUpperCase();
  return `${words[0][0] || ''}${words[1][0] || ''}`.toUpperCase();
}

export function BrandLogoSlideshow({
  filterMode = 'marketed',
  showTabs = false,
  eyebrow = 'Corporate Track Record',
  heading = 'Brands Marketed Across Industry & Technology',
  fadeSurface = 'white',
}: BrandLogoSlideshowProps) {
  const {
    content: { partners },
  } = useSiteContent();
  const { pathname } = useLocation();
  const isQsMinds = pathname === '/qs-minds';

  const [activeMode, setActiveMode] = useState<SlideshowMode>(filterMode);
  const [isPaused, setIsPaused] = useState(false);

  const items = useMemo<LogoCardItem[]>(() => {
    const marketed: LogoCardItem[] = (partners.marketedBrands || []).map(
      (b) => ({
        key: `brand-${b.id}`,
        badge: 'Brand Marketed',
        badgeTone: 'navy',
        name: b.name,
        sector: b.sector,
        description: b.scope,
        logo: b.logo,
        website: b.website,
      })
    );

    const qsPartners: LogoCardItem[] = (
      partners.businessPartnerNetwork || []
    ).map((p) => ({
      key: `partner-${p.id}`,
      badge: 'QS Minds Partner',
      badgeTone: 'blue',
      name: p.name,
      sector: p.sector,
      description: p.relationship,
      logo: p.logo,
      website: p.website,
    }));

    const mode = showTabs ? activeMode : filterMode;
    if (mode === 'marketed') return marketed;
    if (mode === 'partners') return qsPartners;
    return [...marketed, ...qsPartners];
  }, [
    activeMode,
    filterMode,
    partners.businessPartnerNetwork,
    partners.marketedBrands,
    showTabs,
  ]);

  if (items.length === 0) return null;

  // Duplicate strip so the horizontal marquee loops seamlessly edge-to-edge
  const loopItems = [...items, ...items];
  const fadeLeft = isQsMinds
    ? fadeSurface === 'slate'
      ? 'bg-gradient-to-r from-[#0E1C33] to-transparent'
      : 'bg-gradient-to-r from-[#081224] to-transparent'
    : fadeSurface === 'slate'
      ? 'bg-gradient-to-r from-[#F1F5F9] to-transparent'
      : 'bg-gradient-to-r from-white to-transparent';
  const fadeRight = isQsMinds
    ? fadeSurface === 'slate'
      ? 'bg-gradient-to-l from-[#0E1C33] to-transparent'
      : 'bg-gradient-to-l from-[#081224] to-transparent'
    : fadeSurface === 'slate'
      ? 'bg-gradient-to-l from-[#F1F5F9] to-transparent'
      : 'bg-gradient-to-l from-white to-transparent';

  return (
    <div aria-label={heading}>
      {/* Section Header & Controls */}
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold text-[#2563EB]">{eyebrow}</p>
          <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#0B1930] sm:text-3xl">
            {heading}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {showTabs && (
            <div
              role="tablist"
              aria-label="Filter corporate logo stream"
              className="flex flex-wrap gap-1.5"
            >
              {[
                { id: 'marketed', label: 'Marketed Brands' },
                { id: 'partners', label: 'QS Minds Partners' },
                { id: 'all', label: 'All' },
              ].map((tab) => {
                const active = activeMode === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveMode(tab.id as SlideshowMode)}
                    className={`min-h-[44px] sm:min-h-[38px] rounded-sm px-3.5 py-2 text-xs font-semibold transition-colors ${
                      active
                        ? 'bg-[#0B1930] text-white'
                        : 'border border-slate-200 bg-white text-[#334155] hover:text-[#0B1930]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          )}

          <button
            type="button"
            onClick={() => setIsPaused((prev) => !prev)}
            aria-label={
              isPaused ? 'Resume auto-moving logos' : 'Pause auto-moving logos'
            }
            className="inline-flex min-h-[44px] sm:min-h-[38px] items-center gap-1.5 rounded-sm border border-slate-200 bg-white px-4 sm:px-3 py-2 text-xs font-semibold text-[#0B1930] transition-colors hover:border-[#2563EB]"
          >
            {isPaused ? (
              <>
                <Play className="h-3.5 w-3.5 text-[#2563EB]" />
                <span>Play</span>
              </>
            ) : (
              <>
                <Pause className="h-3.5 w-3.5 text-[#2563EB]" />
                <span>Pause</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Continuous Auto-Moving Logo Marquee */}
      <div className="relative mt-8 overflow-hidden">
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-y-0 left-0 z-10 w-8 sm:w-14 ${fadeLeft}`}
        />
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-y-0 right-0 z-10 w-8 sm:w-14 ${fadeRight}`}
        />

        <div
          className={`marquee-track gap-6 ${
            isPaused ? 'marquee-track-paused' : ''
          }`}
        >
          {loopItems.map((item, idx) => {
            const safeWebsite = sanitizeSafeUrl(item.website);
            const hasLogo = Boolean(item.logo && item.logo.trim().length > 0);
            const isDuplicate = idx >= items.length;

            return (
              <article
                key={`${idx}-${item.key}`}
                aria-hidden={isDuplicate ? 'true' : undefined}
                className="industrial-card-3d flex w-[250px] shrink-0 flex-col border border-slate-200 bg-white sm:w-[270px]"
              >
                <div
                  className={`relative flex h-28 items-center justify-center border-b border-slate-200 px-6 py-4 ${
                    hasLogo ? 'logo-plate-light bg-white' : 'bg-[#F8FAFC]'
                  }`}
                >
                  {hasLogo ? (
                    <img
                      src={item.logo}
                      alt={`${item.name} logo`}
                      referrerPolicy="no-referrer"
                      className="max-h-16 max-w-full object-contain"
                    />
                  ) : (
                    <div className="flex flex-col items-center text-center">
                      <div className="industrial-btn-navy-3d flex h-11 w-11 items-center justify-center rounded-sm bg-[#0B1930] font-display text-xs font-bold tracking-wider text-white">
                        {getMonogram(item.name)}
                      </div>
                      <p className="mt-2 line-clamp-1 font-display text-xs font-bold text-[#0B1930]">
                        {item.name}
                      </p>
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <p className="truncate text-[11px] font-semibold text-[#2563EB]">
                      {item.sector}
                    </p>
                    <h3 className="mt-1 truncate font-display text-sm font-bold text-[#0B1930]">
                      {item.name}
                    </h3>
                    <p className="mt-1 line-clamp-1 text-xs text-slate-500">
                      {item.description}
                    </p>
                  </div>

                  {safeWebsite && (
                    <div className="mt-3 border-t border-slate-100 pt-2.5">
                      <a
                        href={safeWebsite}
                        target="_blank"
                        rel="noopener noreferrer"
                        tabIndex={isDuplicate ? -1 : undefined}
                        className="inline-flex min-h-[36px] items-center gap-1 text-xs font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
                      >
                        <span>Visit Brand</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
