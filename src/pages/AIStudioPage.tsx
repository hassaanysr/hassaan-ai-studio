import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';
import { usePageMeta } from '../hooks/usePageMeta';
import { AIStudioTools } from '../components/AIStudioTools';

export function AIStudioPage() {
  const { content: { siteConfig } } = useSiteContent();
  const studio = siteConfig.sections!.aiStudio;
  usePageMeta({ title: studio.heading, description: studio.description });
  return (
    <div>
      <section className="studio-cad-surface border-b border-slate-200 bg-[#0B1930] text-white">
        <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <p className="text-sm font-semibold text-[#93C5FD]">{studio.statusLabel}</p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">{studio.heading}</h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">{studio.description}</p>
          <Link to="/contact" className="mt-7 inline-flex min-h-12 items-center gap-3 rounded-lg bg-[#2563EB] px-6 py-3 font-semibold text-white hover:bg-[#1D4ED8]">{studio.proposalLabel}<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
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
