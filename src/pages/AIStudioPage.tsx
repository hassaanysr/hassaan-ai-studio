import { Link } from 'react-router-dom';
import { ArrowRight, ClipboardCheck, FileText, Workflow, Cpu } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';
import { usePageMeta } from '../hooks/usePageMeta';
import { AIStudioTools } from '../components/AIStudioTools';

export function AIStudioPage() {
  const { content: { siteConfig, profile } } = useSiteContent();
  const studio = siteConfig.sections!.aiStudio;
  usePageMeta({ title: studio.productName + ' | ' + profile.name, description: studio.description });
  return (
    <div>
      <section className="studio-premium-surface border-b border-[#203655] text-white">
        <div className="mx-auto grid max-w-[1200px] items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:px-8 lg:py-20">
          <div>
            <p className="inline-flex items-center gap-2 text-sm font-semibold text-[#93C5FD]"><Cpu className="h-4 w-4" aria-hidden="true"/>{studio.productName} · by {profile.name}</p>
            <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">{studio.heading}</h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">{studio.description}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/ai-studio/assessment" className="inline-flex min-h-12 items-center gap-3 rounded-lg bg-[#2563EB] px-6 py-3 font-semibold text-white hover:bg-[#1D4ED8]">{studio.assessmentCta}<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
              <Link to="/contact" className="inline-flex min-h-12 items-center gap-3 rounded-lg border border-slate-500 px-6 py-3 font-semibold text-white hover:bg-white/10">{studio.proposalLabel}</Link>
            </div>
          </div>
          <div className="studio-product-grid rounded-2xl border border-[#334B69] bg-[#0D2039]/80 p-6 sm:p-8">
            <h2 className="font-display text-xl font-bold text-white">From assessment to execution</h2>
            <div className="mt-5 space-y-3">
              {[{Icon:ClipboardCheck,title:'Assess',label:'Understand your marketing and operational readiness.'},{Icon:FileText,title:'Plan',label:'Get priority recommendations and a tailored enquiry brief.'},{Icon:Workflow,title:'Execute',label:'Discuss scope and delivery with the right professionals.'}].map(({Icon,title,label})=><div key={title} className="flex items-start gap-4 rounded-xl border border-[#334B69] bg-[#081629]/90 p-4"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-[#18365B] text-[#38BDF8]"><Icon className="h-5 w-5" aria-hidden="true"/></span><div><p className="font-semibold text-white">{title}</p><p className="mt-1 text-sm text-slate-300">{label}</p></div></div>)}
            </div>
          </div>
        </div>
      </section>
      <AIStudioTools full />
      <section className="mx-auto flex max-w-[1200px] flex-col items-start gap-4 px-4 py-12 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <h2 className="font-display text-2xl font-bold">{siteConfig.sections!.home.ctaHeading}</h2>
        <Link to="/services" className="inline-flex min-h-12 items-center gap-2 rounded-lg border border-slate-300 px-5 py-3 font-semibold text-[#0B1930] hover:border-[#2563EB]">{siteConfig.sections!.home.servicesLinkLabel}<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
      </section>
    </div>
  );
}
