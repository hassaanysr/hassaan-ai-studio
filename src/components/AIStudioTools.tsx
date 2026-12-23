import { Link } from 'react-router-dom';
import { ArrowRight, FileText, BookOpen, ChartNoAxesCombined, MessageSquare, Cpu } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';

const icons = { content: FileText, catalogue: BookOpen, audit: ChartNoAxesCombined, sales: MessageSquare };

export function AIStudioTools({ full = false, compact = false }: { full?: boolean; compact?: boolean }) {
  const { content: { siteConfig } } = useSiteContent();
  const studio = siteConfig.sections!.aiStudio;
  const orderedTools = [...studio.tools].sort((a, b) => Number(b.id === 'audit') - Number(a.id === 'audit'));
  return (
    <section aria-labelledby="studio-tools-heading" className={compact ? "min-w-0" : "border-b border-slate-200 bg-[#F1F5F9] py-7 sm:py-10"}>
      <div className={compact ? "min-w-0" : "mx-auto max-w-[1050px] px-4 sm:px-6"}>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#2563EB]"><Cpu className="h-4 w-4" aria-hidden="true" />{studio.navLabel}</p>
            <h2 id="studio-tools-heading" className="font-display text-2xl font-bold tracking-tight text-[#0B1930] sm:text-3xl">{studio.previewHeading}</h2>
          </div>
          {!full && <Link to="/ai-studio" className="inline-flex min-h-11 items-center gap-2 font-semibold text-[#2563EB] hover:underline">{studio.exploreLabel}<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>}
        </div>
        <div className="mt-4 grid grid-cols-1 gap-3 min-[360px]:grid-cols-2 xl:grid-cols-4">
          {orderedTools.map(tool => {
            const live = tool.id === "audit";
            const Icon = icons[tool.id as keyof typeof icons] || Cpu;
            return (
              <article key={tool.id} className={'flex min-w-0 flex-col rounded-xl border p-3 sm:p-4 shadow-sm transition-colors hover:border-[#2563EB] '+(live?'border-[#2563EB] bg-white':'border-slate-200 bg-white')}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="grid h-10 w-10 place-items-center rounded-lg bg-[#E8F0FF] text-[#2563EB]"><Icon className="h-5 w-5" aria-hidden="true" /></span>
                  <span className="text-xs font-semibold text-slate-500">{live ? 'Available · Free' : studio.statusLabel}</span>
                </div>
                <h3 className="mt-3 text-sm sm:text-base font-bold leading-snug text-[#0B1930]">{tool.title}</h3>
                <p className="mt-2 flex-1 text-xs leading-relaxed text-slate-600 sm:text-sm">{tool.description}</p>
                <Link to={live ? '/ai-studio/assessment' : '/contact?from=studio&service=' + encodeURIComponent('AI Studio — ' + tool.title)} className="mt-3 inline-flex min-h-11 items-center justify-between gap-2 border-t border-slate-200 pt-3 text-sm font-semibold text-[#2563EB] hover:underline">
                  {live ? studio.assessmentCta : studio.interestLabel}<ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

