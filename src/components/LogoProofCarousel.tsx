import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronDown, Pause, Play } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { useSiteContent } from '../context/SiteContentContext';
import { resolveAssetUrl } from '../lib/mediaUtils';
import { brandAnchor, brandIntro, brandWebsite, fallbackLogo, proofLogos } from '../lib/brandProof';
import type { ProofLogo, ProofMode } from '../lib/brandProof';

function LogoImage({ item }: { item: ProofLogo }) {
  const primary = resolveAssetUrl(item.logo);
  const fallback = fallbackLogo(item.name);
  const [failed, setFailed] = useState<string[]>([]);
  const logo = [primary, fallback].find(url => url && !failed.includes(url));
  return logo ? <img src={logo} alt={item.name + ' logo'} referrerPolicy="no-referrer" loading="lazy" className="h-12 w-full object-contain sm:h-14" onError={() => setFailed(old => [...old, logo])} /> :
    <span className="text-center text-sm font-bold leading-tight text-[#0B1930]">{item.name}</span>;
}

export function LogoProofCarousel({ mode, collection, compact = false }: { mode: ProofMode; collection?: 'trusted' | 'marketed'; compact?: boolean }) {
  const { content: { partners } } = useSiteContent();
  const { pathname, hash } = useLocation();
  const items: ProofLogo[] = collection === 'trusted' ? (partners.trustedLogos || []) : collection === 'marketed' ? (partners.marketedBrands || []) : proofLogos(partners, mode);
  const heading = collection === 'marketed' ? 'Marketed brands' : mode === 'personal' ? (partners.trustedByHeading || 'Work trusted by teams at') : mode === 'industrial' ? 'Experience marketing world-class industries' : 'Our business partners';
  const description = mode === 'industrial' ? 'Industrial marketing experience behind the studio — machinery, manufacturing and OEM brands.' : mode === 'partners' ? 'Independent businesses working with QS Minds.' : undefined;
  const [playing, setPlaying] = useState(() => typeof window !== 'undefined' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const details = useRef<HTMLDetailsElement>(null);
  const [expanded, setExpanded] = useState(false);
  const targetId = hash.startsWith('#brand-') ? hash.slice(1) : '';
  useEffect(() => {
    if (!targetId || !items.some(item => brandAnchor(item) === targetId)) return;
    setExpanded(true);
    if (details.current) details.current.open = true;
    const id = window.setTimeout(() => document.getElementById(targetId)?.scrollIntoView({ block: 'center' }), 150);
    return () => window.clearTimeout(id);
  }, [targetId, items.length]);
  if (!items.length) return compact ? <h2 className="font-display text-xl font-bold text-[#081629]">{heading}</h2> : null;
  const repeats = items.length === 1 ? 1 : Math.max(1, Math.ceil(8 / items.length));
  const row = Array.from({length: repeats}, () => items).flat();
  function target(item: ProofLogo) { return brandWebsite(item) || pathname + '#' + brandAnchor(item); }
  return (
    <section aria-label={heading} className={compact ? 'min-w-0' : 'border-b border-slate-200 bg-[#F8FAFC] py-5 sm:py-7'}>
      <div className={compact ? 'min-w-0' : 'mx-auto max-w-[1050px] px-4 sm:px-6'}>
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0"><h2 className="font-display text-lg font-bold tracking-tight text-[#081629] sm:text-xl">{heading}</h2>{description && <p className="mt-1 text-xs leading-relaxed text-slate-600">{description}</p>}</div>
          {items.length > 1 && <button type="button" className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-[#2563EB] hover:border-[#2563EB] focus-visible:outline-2 focus-visible:outline-[#2563EB]" aria-label={playing ? 'Pause logo slideshow' : 'Play logo slideshow'} onClick={() => setPlaying(p => !p)}>{playing ? <><Pause className="h-4 w-4" />Pause</> : <><Play className="h-4 w-4" />Play</>}</button>}
        </div>
        <div className="logo-flow-window relative mt-3 overflow-hidden">
          <div className={'logo-flow-track '+(playing && items.length>1 ? '' : 'logo-flow-paused')} style={{animationDuration: Math.max(24, row.length*3.8)+'s'}}>
            {(items.length === 1 ? [0] : [0,1]).map(group => <div key={group} className="logo-flow-group" data-duplicate={group===1?'true':undefined} aria-hidden={group===1?'true':undefined}>
              {row.map((item, idx) => <a key={group+'-'+idx+'-'+item.id} href={target(item)} target="_blank" rel="noopener noreferrer" data-duplicate={idx>=items.length?'true':undefined} tabIndex={group===0 && idx<items.length ? 0 : -1} aria-label={item.name+' — opens in a new tab'} title={item.name} className="flex h-[92px] w-[145px] shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white px-4 transition-colors hover:border-[#2563EB] focus-visible:outline-2 focus-visible:outline-[#2563EB] sm:w-[175px]">
                <LogoImage item={item}/>
                </a>)}
            </div>)}
          </div>
        </div>
        <details ref={details} open={expanded} onToggle={e=>setExpanded(e.currentTarget.open)} className="group mt-2">
          <summary className="flex min-h-11 cursor-pointer list-none items-center gap-1.5 text-sm font-semibold text-[#2563EB] [&::-webkit-details-marker]:hidden"><span>{expanded ? 'View less' : 'View more'}</span><ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180"/></summary>
          <div className="grid gap-2 sm:grid-cols-2">
            {items.map(item => {
              const website = brandWebsite(item);
              return <article key={item.id} id={brandAnchor(item)} className="scroll-mt-24 rounded-xl border border-slate-200 bg-white p-3 target:border-[#2563EB]">
                <div className="flex items-center gap-3"><a href={target(item)} target="_blank" rel="noopener noreferrer" aria-label={item.name+' — opens in a new tab'} className="grid h-[66px] w-24 shrink-0 place-items-center rounded-lg border border-slate-100 p-2"><LogoImage item={item}/></a>
                <div className="min-w-0"><h3 className="text-sm font-bold leading-snug text-[#081629]">{item.name}</h3>{item.sector && <p className="mt-1 text-xs leading-snug text-slate-500">{item.sector}</p>}</div></div>
                {brandIntro(item) && <p className="mt-2 text-sm leading-relaxed text-slate-600">{brandIntro(item)}</p>}
                {website && <a href={website} target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex min-h-11 items-center gap-1 text-xs font-semibold text-[#2563EB]">Visit website <ArrowUpRight className="h-3.5 w-3.5"/></a>}
              </article>;
            })}
          </div>
        </details>
      </div>
    </section>
  );
}
