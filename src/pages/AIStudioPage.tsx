import { Link } from 'react-router-dom';
import { ArrowRight, ClipboardCheck, FileText, Workflow, Factory, Cpu, Network, BriefcaseBusiness, FolderKanban, MessageCircle, Target } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';
import { usePageMeta } from '../hooks/usePageMeta';
import { AIStudioTools } from '../components/AIStudioTools';
import { CompactDisclosure } from '../components/CompactDisclosure';
import { LogoProofCarousel } from '../components/LogoProofCarousel';
import { HeroPortfolioSlideshow } from '../components/HeroPortfolioSlideshow';
import { PageShell, PageSection, pagePanel, pagePrimary, pageSecondary } from '../components/PageShell';
import { studioCollaborationHref } from '../lib/studioCollaboration';

const sections=[
  {id:'studio-intro',label:'Introduction',Icon:Cpu},
  {id:'industrial-markets',label:'Who we serve',Icon:Factory},
  {id:'studio-tools',label:'AI tools',Icon:ClipboardCheck},
  {id:'industrial-services',label:'Marketing services',Icon:BriefcaseBusiness},
  {id:'industry-experience',label:'Industry experience',Icon:Network},
  {id:'studio-work',label:'Selected work',Icon:FolderKanban},
  {id:'studio-process',label:'How it works',Icon:Workflow},
  {id:'studio-contact',label:'Start a project',Icon:MessageCircle},
] as const;
const industries=[
  {title:'Machinery & equipment suppliers',description:'Product positioning, technical catalogues and distributor campaigns.'},
  {title:'Manufacturers & industrial SMEs',description:'Brand visibility, B2B content and structured enquiry generation.'},
  {title:'OEMs & international partners',description:'Local market communication, exhibition campaigns and buyer-ready documentation.'},
];
export function AIStudioPage() {
  const { content: { siteConfig, services } } = useSiteContent();
  const studio=siteConfig.sections!.aiStudio;
  const home=siteConfig.sections!.home;
  const servicePage=siteConfig.sections!.servicesPage;
  const relevantServices=services.filter(service=>!['business-consulting','education-recruitment-marketing'].includes(service.id));
  usePageMeta({title:siteConfig.sections!.seo.homeTitle,description:siteConfig.sections!.seo.homeDescription});
  return <PageShell sections={sections} ctaLabel="Get started" ctaTarget="studio-contact">
    <section id="studio-intro" tabIndex={-1} className="studio-premium-surface scroll-mt-36 overflow-hidden rounded-2xl p-5 text-white sm:p-8 lg:scroll-mt-24">
      <p className="text-sm font-semibold text-blue-200"><Cpu className="mr-1 inline h-4 w-4" aria-hidden="true"/>{studio.productName}</p>
      <h1 className="mt-3 max-w-2xl font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-5xl">{studio.missionHeadline}</h1>
      <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-200 sm:text-base">{studio.missionIntro}</p>
      <p className="mt-3 max-w-xl border-l-2 border-blue-300 pl-3 text-sm font-medium leading-relaxed text-white sm:text-base">{studio.collaborationIntro}</p>
      <div className="mt-5 flex flex-wrap gap-2"><Link to={studioCollaborationHref} className={pagePrimary}>{studio.collaborationCta}<ArrowRight className="h-4 w-4" aria-hidden="true"/></Link><Link to="/ai-studio/assessment" className={pageSecondary}>{studio.assessmentCta}</Link><Link to="/contact?from=studio" className="inline-flex min-h-11 items-center rounded-xl border border-white/40 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/10">{studio.proposalLabel}</Link></div>
      <p className="mt-3 text-xs text-blue-200">Free business self-assessment · No sign-in required</p>
    </section>
    <PageSection id="industrial-markets" title="Built for industrial businesses">
      <div className="grid gap-2 sm:grid-cols-3">{industries.map(item=><article key={item.title} className="rounded-xl bg-slate-50 p-4"><Factory className="h-5 w-5 text-blue-600" aria-hidden="true"/><h3 className="mt-2 text-sm font-bold text-[#081629]">{item.title}</h3><p className="mt-1 text-sm leading-relaxed text-slate-600">{item.description}</p></article>)}</div>
    </PageSection>
    <section id="studio-tools" tabIndex={-1} className={pagePanel} aria-label="Industrial AI tools"><AIStudioTools full compact/></section>
    <PageSection id="industrial-services" title="Industrial marketing services">
      <div className="grid gap-2 sm:grid-cols-2">{relevantServices.map(service=><article key={service.id} className="rounded-xl border border-slate-200 p-4"><h3 className="font-semibold text-[#081629]">{service.title}</h3><p className="mt-1 text-sm leading-relaxed text-slate-600">{service.shortDescription}</p><div className="mt-3"><CompactDisclosure title="What is included"><ul className="list-disc space-y-1 pl-4 text-sm text-slate-600">{service.capabilities.map(c=><li key={c}>{c}</li>)}</ul></CompactDisclosure></div><Link to={'/contact?from=studio&service='+encodeURIComponent(service.title)} className="mt-1 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-blue-700">Discuss this service <ArrowRight className="h-4 w-4"/></Link></article>)}</div>
      <div className="mt-3"><CompactDisclosure title={home.freelanceHeading}><div className="grid gap-3 sm:grid-cols-2">{home.freelanceTracks.map(track=><article key={track.code} className="rounded-lg border border-slate-200 p-3"><h3 className="font-semibold text-[#081629]">{track.title}</h3><p className="mt-1 text-xs font-semibold text-blue-700">{track.timeline}</p><p className="mt-2 text-sm text-slate-600">{track.scope}</p></article>)}</div></CompactDisclosure></div>
    </PageSection>
    <section id="industry-experience" tabIndex={-1} aria-label="Industry experience" className={pagePanel}><LogoProofCarousel mode="industrial" compact/></section>
    <PageSection id="studio-work" title="Industrial marketing experience"><HeroPortfolioSlideshow industrial/></PageSection>
    <PageSection id="studio-process" title="From business assessment to execution">
      <div className="grid gap-2 sm:grid-cols-3">{[{Icon:ClipboardCheck,title:'Assess',label:'Identify marketing and sales gaps.'},{Icon:FileText,title:'Plan',label:'Get a practical project brief.'},{Icon:Target,title:'Execute',label:'Request support for your priorities.'}].map(({Icon,title,label})=><article key={title} className="rounded-xl bg-slate-50 p-4"><Icon className="h-5 w-5 text-blue-600"/><h3 className="mt-2 font-semibold text-[#081629]">{title}</h3><p className="mt-1 text-sm text-slate-600">{label}</p></article>)}</div>
      <div className="mt-3"><CompactDisclosure title={servicePage.processHeading}><div className="grid gap-3 sm:grid-cols-2">{servicePage.processSteps.map(step=><article key={step.step} className="rounded-lg bg-slate-50 p-3"><h3 className="font-semibold text-[#081629]">{step.title}</h3><p className="mt-1 text-sm text-slate-600">{step.description}</p></article>)}</div></CompactDisclosure></div>
    </PageSection>
    <section id="studio-contact" tabIndex={-1} className="scroll-mt-36 rounded-2xl bg-[#081629] p-5 text-white sm:p-7 lg:scroll-mt-24"><h2 className="font-display text-2xl font-bold text-white">Ready to grow your industrial business?</h2><p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-300">Start with a free assessment or tell us what your business needs. We can discuss the right scope before any paid work begins.</p><div className="mt-4 flex flex-wrap gap-2"><Link to="/ai-studio/assessment" className={pagePrimary}>{studio.assessmentCta}<ArrowRight className="h-4 w-4"/></Link><Link to="/contact?from=studio" className={pageSecondary}>{studio.proposalLabel}</Link></div></section>
  </PageShell>;
}
