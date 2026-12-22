import { useMemo, useState } from 'react';
import { useSiteContent } from '../context/SiteContentContext';
import { resolveAssetUrl } from '../lib/mediaUtils';

function LogoSymbol({ name }: { name: string }) {
  const words = name
    .replace(/[^a-zA-Z0-9\s]/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  const code =
    words.length === 0
      ? 'CO'
      : words.length === 1
        ? words[0].slice(0, 2).toUpperCase()
        : `${words[0][0] || ''}${words[1][0] || ''}`.toUpperCase();

  return (
    <div className="flex items-center gap-2.5 select-none opacity-75 transition-opacity duration-200 hover:opacity-100">
      <svg
        viewBox="0 0 28 28"
        aria-hidden="true"
        className="h-6 w-6 shrink-0 text-[#0B1930]"
      >
        <polygon
          points="14,2 25,8 25,20 14,26 3,20 3,8"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
        <text
          x="14"
          y="17.5"
          textAnchor="middle"
          fontSize="9"
          fontWeight="700"
          fill="#2563EB"
          fontFamily="Manrope, sans-serif"
        >
          {code}
        </text>
      </svg>
      <span className="font-display text-sm font-bold tracking-tight text-[#0B1930] whitespace-nowrap sm:text-base">
        {name}
      </span>
    </div>
  );
}

export function TrustedLogosBar() {
  const {
    content: { partners },
  } = useSiteContent();
  const [failedLogos, setFailedLogos] = useState<Record<string, boolean>>({});

  const heading = partners.trustedByHeading?.trim() || 'Work trusted by teams at';

  const logos = useMemo(() => {
    const dedicated = partners.trustedLogos || [];
    if (dedicated.length > 0) return dedicated;
    return (partners.marketedBrands || []).map((b) => ({
      id: b.id,
      name: b.name,
      logo: b.logo,
    }));
  }, [partners.marketedBrands, partners.trustedLogos]);

  if (logos.length === 0) return null;

  // Duplicate strip multiple times so continuous right-to-left motion never leaves gaps even on ultrawide viewports
  const loopLogos = [...logos, ...logos, ...logos, ...logos];

  return (
    <section
      aria-label={heading}
      className="border-b border-slate-200 bg-[#F8FAFC] py-6 sm:py-7"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-semibold tracking-wide text-slate-500">
          {heading}
        </p>

        <div className="relative mt-4 overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#F8FAFC] to-transparent sm:w-20"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#F8FAFC] to-transparent sm:w-20"
          />

          <div className="logos-marquee-track gap-12 sm:gap-16">
            {loopLogos.map((item, idx) => {
              const resolvedLogo = resolveAssetUrl(item.logo);
              const hasUploadedLogo =
                Boolean(resolvedLogo) && !failedLogos[item.id];
              const isDuplicate = idx >= logos.length;

              return (
                <div
                  key={`${idx}-${item.id}`}
                  aria-hidden={isDuplicate ? 'true' : undefined}
                  className="flex shrink-0 items-center justify-center py-1"
                >
                  {hasUploadedLogo ? (
                    <img
                      src={resolvedLogo}
                      alt={item.name}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedLogos((prev) => ({
                          ...prev,
                          [item.id]: true,
                        }))
                      }
                      className="h-8 w-auto max-w-[140px] object-contain opacity-80 grayscale transition-all duration-200 hover:opacity-100 hover:grayscale-0 sm:h-10"
                    />
                  ) : (
                    <LogoSymbol name={item.name} />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
