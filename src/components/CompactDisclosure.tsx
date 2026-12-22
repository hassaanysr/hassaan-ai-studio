import type { ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';

export function CompactDisclosure({ title, children, hint }: { title: string; children: ReactNode; hint?: string }) {
  return (
    <details className="group rounded-xl border border-slate-200 bg-white">
      <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 font-semibold text-[#081629] focus-visible:outline-2 focus-visible:outline-[#2563EB] [&::-webkit-details-marker]:hidden">
        <span className="min-w-0">{title}{hint && <span className="mt-1 block text-xs font-normal text-slate-500">{hint}</span>}</span>
        <ChevronDown className="h-5 w-5 shrink-0 text-[#2563EB] transition-transform group-open:rotate-180" aria-hidden="true"/>
      </summary>
      <div className="border-t border-slate-100 p-4 sm:p-5">{children}</div>
    </details>
  );
}
