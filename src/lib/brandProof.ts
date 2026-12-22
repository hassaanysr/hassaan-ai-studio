import type { PartnersData } from '../types/content';

export type ProofMode = 'personal' | 'industrial' | 'partners';
export type ProofLogo = { id: string; name: string; logo: string; sector?: string; website?: string; introduction?: string; scope?: string; relationship?: string };
const normalize = (name: string) => name.toLowerCase().replace(/[^a-z0-9]/g, '');
const known: Record<string, { website?: string; introduction: string }> = {
  dgtech: { website: 'https://www.dgtechmachinery.com/', introduction: 'Supplies plastic manufacturing machinery and complete production solutions across Pakistan.' },
  sound: { website: 'https://www.soundimm.com/', introduction: 'Manufactures industrial injection moulding machines in Zhejiang, China.' },
  victor: { website: 'https://www.victorcn.com/', introduction: 'Plastic machinery manufacturer specialising in injection blow moulding and precision packaging.' },
  lisong: { website: 'https://www.chinalisong.com/', introduction: 'Develops high-speed injection moulding systems for thin-wall packaging and other industrial applications.' },
  iicc: { website: 'https://iicc.com.pk/', introduction: 'Professional HSE training, international certifications and Gulf career development.' },
  qsminds: { website: 'https://www.linkedin.com/company/qsminds/', introduction: 'Business consultation and execution network bringing together multidisciplinary specialists.' },
  campussolutions: { introduction: 'Institutional supplies and procurement solutions for education centres and corporate organisations.' },
  cert2career: { introduction: 'QHSE certifications and career development for professionals pursuing overseas opportunities.' },
  njtech: { introduction: 'IT solutions and imported laptops for institutional, office and corporate customers.' },
  impactengine: { introduction: 'Project management, process optimisation, ISO compliance and operational excellence solutions.' },
  zylo: { introduction: 'A sustainable cutlery venture focused on alternatives to conventional disposable plastic.' },
  chineseoem: { introduction: 'Chinese manufacturing partners represented through industrial product marketing and technical catalogues.' },
};
function knownBrand(name: string) {
  const key = normalize(name);
  return Object.entries(known).find(([prefix]) => key.startsWith(prefix))?.[1];
}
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
export function brandAnchor(item: ProofLogo) {
  return 'brand-' + normalize(item.name) + '-' + normalize(item.id);
}
export function brandWebsite(item: ProofLogo): string {
  for (const candidate of [item.website, knownBrand(item.name)?.website]) {
    if (!candidate) continue;
    try { const url = new URL(candidate); if (url.protocol === 'https:' || url.protocol === 'http:') return url.href; } catch { /* Ignore malformed or unsafe links. */ }
  }
  return '';
}
export function brandIntro(item: ProofLogo) {
  return item.introduction?.trim() || item.relationship?.trim() || item.scope?.trim() || knownBrand(item.name)?.introduction || item.sector?.trim() || '';
}
export function proofLogos(partners: PartnersData, mode: ProofMode): ProofLogo[] {
  if (mode === 'partners') return partners.businessPartnerNetwork;
  const results = new Map<string, ProofLogo>();
  for (const entry of [...(partners.trustedLogos || []), ...(partners.marketedBrands || [])]) {
    const key = normalize(entry.name);
    const previous = results.get(key);
    const current = entry as ProofLogo;
    results.set(key, { ...previous, ...current, logo: current.logo || previous?.logo || '', website: current.website || previous?.website, introduction: current.introduction || previous?.introduction });
  }
  const all = [...results.values()];
  if (mode === 'personal') return all;
  return all.filter(item => /machinery|manufactur|industrial|\boem\b|plastics?|textile|extrusion|injection|mould|mold|engineering|packaging/i.test(item.name + ' ' + (item.sector || '')) &&
    !/qs minds|campus|iicc|zylo|cert2career|education|recruitment/i.test(item.name));
}
