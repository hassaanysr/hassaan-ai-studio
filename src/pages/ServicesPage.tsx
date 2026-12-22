import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';
import { usePageMeta } from '../hooks/usePageMeta';
import { ServiceCard } from '../components/ServiceCard';
import { RevealOnScroll } from '../components/RevealOnScroll';

export function ServicesPage() {
  const {
    content: { services, siteConfig },
  } = useSiteContent();

  const sections = siteConfig.sections!;
  const sp = sections.servicesPage;
  const seo = sections.seo;

  usePageMeta({
    title: seo.servicesTitle,
    description: seo.servicesDescription,
    keywords:
      'Industrial Marketing Services, B2B Exhibition Marketing, Technical Catalogues, Machinery Marketing',
  });

  return (
    <div>
      {/* Header */}
      <section className="studio-cad-surface border-b border-slate-200 bg-[#F1F5F9] py-12 lg:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-[#2563EB]">
            {sp.eyebrow}
          </p>
          <h1 className="mt-2 max-w-3xl font-display text-3xl font-bold tracking-tight text-[#0B1930] [text-wrap:balance] sm:text-4xl lg:text-5xl">
            {sp.headline}
          </h1>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-[#334155]">
            {sp.description}
          </p>
        </div>
      </section>

      {/* Six Service Sections */}
      <section className="border-b border-slate-200 bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <RevealOnScroll className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </RevealOnScroll>
        </div>
      </section>

      {/* Concise Working Methodology */}
      <section className="border-b border-slate-200 bg-[#F1F5F9] py-12 lg:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <div className="max-w-xl">
              <p className="text-xs font-semibold text-[#2563EB]">
                {sp.processEyebrow}
              </p>
              <h2 className="mt-1.5 font-display text-2xl font-bold text-[#0B1930] sm:text-3xl">
                {sp.processHeading}
              </h2>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-px border border-slate-200 bg-slate-200 md:grid-cols-3">
              {sp.processSteps.map((item) => (
                <div key={item.step} className="bg-white p-6 sm:p-7">
                  <p className="font-display text-sm font-bold tabular-nums text-[#2563EB]">
                    {item.step}
                  </p>
                  <h3 className="mt-2 font-display text-lg font-bold text-[#0B1930]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#334155]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* Direct CTA */}
      <section className="bg-[#0B1930] py-12 text-white">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div>
            <h2 className="font-display text-2xl font-bold text-white">
              {sp.ctaHeading}
            </h2>
            <p className="mt-1.5 text-sm text-slate-300">
              {sp.ctaDescription}
            </p>
          </div>
          <Link
            to="/contact"
            className="industrial-btn-3d inline-flex min-h-[50px] sm:min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-sm bg-[#2563EB] px-6 py-3 text-[15px] sm:text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#1D4ED8]"
          >
            <span>{sp.ctaButtonLabel}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
