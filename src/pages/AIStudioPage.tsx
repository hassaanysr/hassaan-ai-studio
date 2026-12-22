import { Link } from 'react-router-dom';
import { ArrowRight, ClipboardCheck, FileText, Factory, Workflow } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';
import { usePageMeta } from '../hooks/usePageMeta';
import { AIStudioTools } from '../components/AIStudioTools';
import { CompactDisclosure } from '../components/CompactDisclosure';
import industrialImage from '../assets/images/project_industrial_machinery_1797403061670.jpg';

export function AIStudioPage() {
  const { content: { siteConfig, services } } = useSiteContent();
  const studio = siteConfig.sections!.aiStudio;
  const home = siteConfig.sections!.home;
  const relevantServices = services.filter(service => !['business-consulting', 'education-recruitment-marketing'].includes(service.id));
  const servicePage = siteConfig.sections!.servicesPage;
  usePageMeta({ title: studio.productName, description: studio.description });
  return (
    <div className="bg-white">
      <section className="studio-premium-surface text-white">
        <div className="mx-auto grid max-w-[1050px] items-center gap-7 px-4 py-8 sm:px-6 sm:py-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
          <div>
            <h1 className="max-w-[18ch] font-display text-[clamp(2rem,6.5vw,3.8rem)] font-bold leading-[1.08] tracking-[-0.04em] text-white">{studio.heroHeadline}</h1>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">{studio.heroIntro}</p>
            <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
              <Link to="/ai-studio/assessment" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1D4ED8]">{studio.assessmentCta}<ArrowRight className="h-4 w-4" aria-hidden="true"/></Link>
              <Link to="/contact?from=studio" className="inline-flex min-h-12 items-center justify-center rounded-lg border border-[#526580] px-5 py-3 text-sm font-semibold text-white hover:bg-white/10">{studio.proposalLabel}</Link>
            </div>
            <p className="mt-3 text-xs text-[#93C5FD]">Free self-assessment · No sign-in required</p>
          </div>
          <div className="relative overflow-hidden rounded-xl border border-[#334B69] bg-[#0B1930]">
            <img src={industrialImage} alt="Industrial manufacturing machinery" className="h-36 w-full object-cover sm:h-52 lg:h-60" />
            <div className="flex items-center gap-3 p-3 sm:p-4"><Factory className="h-5 w-5 shrink-0 text-[#38BDF8]" aria-hidden="true"/><p className="text-xs font-medium leading-snug text-slate-200">{studio.description}</p></div>
          </div>
        </div>
      </section>
      <AIStudioTools full />
      <section className="mx-auto max-w-[1050px] px-4 py-8 sm:px-6 sm:py-10">
        <h2 className="font-display text-2xl font-bold tracking-tight text-[#081629]">How we help your business</h2>
        <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
          {[{Icon:ClipboardCheck,title:'Assess',label:'Identify gaps and opportunities.'},{Icon:FileText,title:'Plan',label:'Get a practical project brief.'},{Icon:Workflow,title:'Execute',label:'Request support for your priorities.'}].map(({Icon,title,label})=><div key={title} className="flex items-center gap-3 rounded-xl border border-slate-200 bg-[#F8FAFC] p-3"><Icon className="h-5 w-5 shrink-0 text-[#2563EB]" aria-hidden="true"/><div><h3 className="font-semibold text-[#081629]">{title}</h3><p className="mt-0.5 text-xs text-slate-600">{label}</p></div></div>)}
        </div>
        <div className="mt-5 grid gap-2">
          <CompactDisclosure title="Industrial marketing services" hint="Technical marketing, digital campaigns and branding">
            <div className="grid gap-3 sm:grid-cols-2">{relevantServices.map(service=><article key={service.id} className="rounded-lg border border-slate-200 p-4"><h3 className="font-semibold text-[#081629]">{service.title}</h3><p className="mt-1 text-sm leading-relaxed text-slate-600">{service.shortDescription}</p><ul className="mt-2 space-y-1 text-xs text-slate-500">{service.capabilities.map(c=><li key={c}>• {c}</li>)}</ul><Link to={'/contact?from=studio&service='+encodeURIComponent(service.title)} className="mt-3 inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-[#2563EB]">Discuss this service <ArrowRight className="h-4 w-4" aria-hidden="true"/></Link></article>)}</div>
          </CompactDisclosure>
          <CompactDisclosure title={home.freelanceHeading}>
            <div className="grid gap-3 sm:grid-cols-3">{home.freelanceTracks.map(track=><article key={track.code} className="rounded-lg border border-slate-200 p-3"><h3 className="font-semibold text-[#081629]">{track.title}</h3><p className="mt-1 text-xs font-semibold text-[#2563EB]">{track.timeline}</p><p className="mt-2 text-sm text-slate-600">{track.scope}</p></article>)}</div>
          </CompactDisclosure>
          <CompactDisclosure title={servicePage.processHeading}>
            <div className="grid gap-3 sm:grid-cols-3">{servicePage.processSteps.map(step=><article key={step.step} className="rounded-lg bg-[#F8FAFC] p-3"><h3 className="font-semibold text-[#081629]">{step.title}</h3><p className="mt-1 text-sm text-slate-600">{step.description}</p></article>)}</div>
          </CompactDisclosure>
        </div>
        <Link to="/contact?from=studio" className="mt-5 flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#081629] px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800 sm:w-fit">{studio.proposalLabel}<ArrowRight className="h-4 w-4" aria-hidden="true"/></Link>
      </section>
    </div>
  );
}
