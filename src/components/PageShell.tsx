import { useEffect, useState, type ReactNode } from 'react';
import { ArrowRight, ChevronDown, type LucideIcon } from 'lucide-react';

export type PageNavItem = { id: string; label: string; Icon: LucideIcon };
export const pagePanel = 'min-w-0 break-words scroll-mt-36 rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 lg:scroll-mt-24';
export const pagePrimary = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]';
export const pageSecondary = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-[#081629] hover:border-blue-500 focus-visible:outline-2 focus-visible:outline-[#2563EB]';
export function PageSection({id,title,children}: {id:string;title:string;children:ReactNode}) {
  return <section id={id} tabIndex={-1} aria-labelledby={id+'-title'} className={pagePanel}>
    <h2 id={id+'-title'} className="mb-4 font-display text-xl font-bold tracking-tight text-[#081629] sm:text-2xl">{title}</h2>{children}
  </section>;
}
export function jumpToSection(id:string) {
  const target=document.getElementById(id);
  if (!target) return;
  window.history.replaceState(window.history.state,'','#'+id);
  target.scrollIntoView({block:'start',behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
}
export function PageShell({sections,ctaLabel,ctaTarget,children}: {sections:readonly PageNavItem[];ctaLabel:string;ctaTarget:string;children:ReactNode}) {
  const [active,setActive]=useState(sections[0]?.id||'');
  useEffect(()=>{
    let frame=0;
    const update=()=>{
      cancelAnimationFrame(frame);
      frame=requestAnimationFrame(()=>{
        const offset=innerWidth<1024?156:110;
        let current=sections[0]?.id||'';
        for(const {id} of sections) if((document.getElementById(id)?.getBoundingClientRect().top??Infinity)<=offset) current=id;
        if(scrollY>0&&scrollY+innerHeight>=document.documentElement.scrollHeight-4) current=sections[sections.length-1]?.id||current;
        setActive(current);
      });
    };
    update();
    window.addEventListener('scroll',update,{passive:true});
    window.addEventListener('resize',update);
    const initial=sections.find(item=>item.id===window.location.hash.slice(1));
    const timer=initial?window.setTimeout(()=>document.getElementById(initial.id)?.scrollIntoView({block:'start'}),120):undefined;
    return()=>{cancelAnimationFrame(frame);window.clearTimeout(timer);window.removeEventListener('scroll',update);window.removeEventListener('resize',update);};
  },[sections]);
  return <div className="bg-[#F8FAFC]">
    <div className="mx-auto max-w-[1200px] px-3 pb-8 sm:px-6 lg:grid lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-6 lg:pt-6">
      <nav aria-label="Page sections" className="sticky top-16 z-30 -mx-3 flex items-center gap-2 border-b border-slate-200 bg-white/95 px-3 py-2 backdrop-blur lg:hidden">
        <div className="relative min-w-0 flex-1">
          <label htmlFor="page-section-select" className="sr-only">Jump to a section</label>
          <select id="page-section-select" value={active} onChange={e=>{setActive(e.target.value);jumpToSection(e.target.value);}} className="min-h-11 w-full appearance-none rounded-xl border border-slate-200 bg-[#F8FAFC] py-2 pl-3 pr-8 text-sm font-semibold text-[#081629] focus-visible:outline-2 focus-visible:outline-[#2563EB]">
            {sections.map(({id,label})=><option key={id} value={id}>{label}</option>)}
          </select>
          <ChevronDown className="pointer-events-none absolute right-3 top-3.5 h-4 w-4 text-blue-600" aria-hidden="true"/>
        </div>
        <a href={'#'+ctaTarget} onClick={e=>{e.preventDefault();jumpToSection(ctaTarget);}} className="inline-flex min-h-11 shrink-0 items-center gap-1 rounded-xl bg-[#081629] px-3 text-xs font-semibold text-white sm:text-sm">{ctaLabel}<ArrowRight className="h-4 w-4" aria-hidden="true"/></a>
      </nav>
      <aside className="sticky top-20 hidden max-h-[calc(100dvh-6rem)] min-w-0 self-start overflow-y-auto lg:block">
        <nav aria-label="Page sections" className="rounded-2xl border border-slate-200 bg-white p-2">
          <p className="px-3 py-2 text-xs font-semibold text-slate-500">Explore this page</p>
          {sections.map(({id,label,Icon})=><a key={id} href={'#'+id} onClick={e=>{e.preventDefault();jumpToSection(id);}} aria-current={active===id?'location':undefined} className={'flex min-h-11 items-center gap-2.5 rounded-lg px-3 text-sm font-medium '+(active===id?'bg-[#081629] text-white':'text-slate-600 hover:bg-blue-50 hover:text-blue-700')}><Icon className={'h-4 w-4 shrink-0 '+(active===id?'text-blue-300':'text-blue-600')} aria-hidden="true"/>{label}</a>)}
        </nav>
      </aside>
      <div className="min-w-0 space-y-3 pt-3 sm:space-y-5 lg:pt-0">{children}</div>
    </div>
  </div>;
}
