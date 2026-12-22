import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';
import { resolveAssetUrl } from '../lib/mediaUtils';
import type { PartnersData } from '../types/content';

type Mode = 'personal' | 'industrial' | 'partners';
type Logo = { id: string; name: string; logo: string; sector?: string };
const normalize = (name: string) => name.toLowerCase().replace(/[^a-z0-9]/g, '');
export function fallbackLogo(name: string): string {
  const key = normalize(name);
  if (key.includes('impactengine')) return '/assets/images/logos/impact-engine.png';
  if (key.includes('njtech')) return '/assets/images/logos/nj-tech.jpeg';
  if (key.includes('cert2career')) return '/assets/images/logos/cert2career.jpg';
  if (key.includes('campussolutions')) return '/assets/images/logos/campus-solutions.png';
  if (key.includes('dgtech')) return '/assets/images/logos/dg-tech.webp';
  if (key === 'qsminds') return '/assets/aistudio/Picture1_b0f49edf.png';
  return '';
}

export function proofLogos(partners: PartnersData, mode: Mode): Logo[] {
  if (mode === 'partners') return partners.businessPartnerNetwork;
  const marketed = partners.marketedBrands || [];
  const trusted = partners.trustedLogos || [];
  const results = new Map<string, Logo>();
  for (const entry of [...trusted, ...marketed]) {
    const key = normalize(entry.name);
    const previous = results.get(key);
    results.set(key, { ...previous, ...entry, logo: entry.logo || previous?.logo || '' });
  }
  const all = [...results.values()];
  if (mode === 'personal') return all;
  return all.filter(item => /machinery|manufactur|industrial|\boem\b|plastics?|textile|extrusion|injection|mould|mold|engineering|packaging/i.test(item.name + ' ' + (item.sector || '')) &&
    !/qs minds|campus|iicc|zylo|cert2career|education|recruitment/i.test(item.name));
}

function LogoTile({ item }: { item: Logo }) {
  const primary = resolveAssetUrl(item.logo);
  const fallback = fallbackLogo(item.name);
  const [failed, setFailed] = useState<string[]>([]);
  const logo = [primary, fallback].find(url => url && !failed.includes(url));
  return (
    <div className="flex w-[145px] shrink-0 snap-start flex-col items-center justify-center rounded-xl border border-slate-200 bg-white px-3 py-3 text-center sm:w-[185px]">
      {logo ? <img src={logo} alt={item.name + ' logo'} referrerPolicy="no-referrer" loading="lazy" className="h-14 w-full object-contain sm:h-16" onError={() => setFailed(old => [...old, logo])} /> :
        <div className="flex h-14 items-center justify-center text-sm font-bold text-[#0B1930] sm:h-16">{item.name}</div>}
      {logo && <p className="mt-2 text-xs font-semibold leading-snug text-slate-700">{item.name}</p>}
      {item.sector && <p className="mt-1 text-[11px] leading-snug text-slate-500">{item.sector}</p>}
    </div>
  );
}

export function LogoProofCarousel({ mode }: { mode: Mode }) {
  const { content: { partners } } = useSiteContent();
  const items = proofLogos(partners, mode);
  const heading = mode === 'personal' ? (partners.trustedByHeading || 'Work trusted by teams at') : mode === 'industrial' ? 'Experience marketing world-class industries' : 'Our business partners';
  const description = mode === 'industrial' ? 'Industrial marketing experience behind the studio — machinery, manufacturing and OEM brands.' : mode === 'partners' ? 'Independent businesses working with QS Minds.' : undefined;
  const track = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(() => typeof window !== 'undefined' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [interacting, setInteracting] = useState(false);
  const step = (direction: number) => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    if (max <= 1) return;
    const card = el.firstElementChild;
    const width = card ? card.getBoundingClientRect().width + 12 : 160;
    const next = direction > 0 && el.scrollLeft >= max - 3 ? 0 : direction < 0 && el.scrollLeft <= 3 ? max : Math.max(0, Math.min(max, el.scrollLeft + direction * width));
    el.scrollTo({ left: next, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };
  useEffect(() => {
    if (!playing || interacting || items.length < 2) return;
    const timer = window.setInterval(() => step(1), 4000);
    return () => window.clearInterval(timer);
  }, [playing, interacting, items.length]);
  if (!items.length) return null;
  const control = 'grid h-11 w-11 shrink-0 place-items-center rounded-lg border border-slate-200 bg-white text-[#2563EB] hover:border-[#2563EB] focus-visible:outline-2 focus-visible:outline-[#2563EB]';
  return (
    <section aria-label={heading} className="border-b border-slate-200 bg-[#F8FAFC] py-5 sm:py-7">
      <div className="mx-auto max-w-[1050px] px-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="min-w-0"><h2 className="font-display text-lg font-bold tracking-tight text-[#081629] sm:text-xl">{heading}</h2>{description && <p className="mt-1 text-xs text-slate-600">{description}</p>}</div>
          {items.length > 1 && <div className="flex gap-1.5">
            <button type="button" className={control} aria-label="Previous logos" onClick={() => { setPlaying(false); step(-1); }}><ChevronLeft className="h-5 w-5" /></button>
            <button type="button" className={control} aria-label={playing ? 'Pause logo slideshow' : 'Play logo slideshow'} onClick={() => setPlaying(p => !p)}>{playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}</button>
            <button type="button" className={control} aria-label="Next logos" onClick={() => { setPlaying(false); step(1); }}><ChevronRight className="h-5 w-5" /></button>
          </div>}
        </div>
        <div ref={track} onMouseEnter={() => setInteracting(true)} onMouseLeave={() => setInteracting(false)} onFocus={() => setInteracting(true)} onBlur={() => setInteracting(false)} onTouchStart={() => setPlaying(false)} tabIndex={0} aria-label="Scroll to see more company logos" className="mt-3 flex gap-3 overflow-x-auto snap-x snap-mandatory pb-2 focus-visible:outline-2 focus-visible:outline-[#2563EB]">
          {items.map(item => <LogoTile key={item.id} item={item} />)}
        </div>
      </div>
    </section>
  );
}
