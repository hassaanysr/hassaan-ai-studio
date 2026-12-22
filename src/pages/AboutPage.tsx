import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Download, MapPin, UserRound } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';
import { usePageMeta } from '../hooks/usePageMeta';
import { resolveAssetUrl, sanitizeSafeUrl } from '../lib/mediaUtils';
import { CompactDisclosure } from '../components/CompactDisclosure';
import { LogoProofCarousel } from '../components/LogoProofCarousel';
import { HeroPortfolioSlideshow } from '../components/HeroPortfolioSlideshow';

export function AboutPage() {
  const { content: { profile, projects, partners, siteConfig } } = useSiteContent();
  const about = siteConfig.sections!.about;
  const seo = siteConfig.sections!.seo;
  usePageMeta({ title: seo.aboutTitle, description: seo.aboutDescription });
  const portrait = resolveAssetUrl(profile.portraitImage || partners.qsMinds.founderImage || partners.qsMinds.visionaryMinds?.find(m=>m.id==='mind-hassaan')?.portraitImage || '');
  const [failedPortrait, setFailedPortrait] = useState('');
  const cv = sanitizeSafeUrl(profile.cvUrl, {allowPdfDataUrl:true});
  const linkedin = sanitizeSafeUrl(siteConfig.contact.linkedinUrl);
  const featured = projects.filter(p=>p.featured).slice(0,3);
  const selected = featured.length ? featured : projects.slice(0,3);
  return (
    <div className="bg-[#F8FAFC]">
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-[1050px] items-center gap-5 px-4 py-8 sm:grid-cols-[180px_1fr] sm:px-6 sm:py-10 lg:grid-cols-[260px_1fr] lg:gap-9">
          <div className="mx-auto flex h-32 w-32 items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-[#E8F0FF] sm:h-48 sm:w-44 lg:h-64 lg:w-60">
            {portrait && portrait!==failedPortrait ? <img src={portrait} alt={profile.portraitAlt||profile.name} onError={()=>setFailedPortrait(portrait)} className="h-full w-full object-cover object-top" referrerPolicy="no-referrer"/> : <UserRound className="h-12 w-12 text-[#2563EB]" aria-hidden="true"/>}
          </div>
          <div className="text-center sm:text-left">
            <h1 className="font-display text-3xl font-bold tracking-tight text-[#081629] sm:text-5xl">{profile.name}</h1>
            <p className="mt-2 text-base font-semibold text-[#2563EB]">{profile.title}</p>
            <p className="mt-1 text-sm text-slate-600">{profile.education}</p>
            <p className="mt-2 flex items-center justify-center gap-1.5 text-xs text-slate-500 sm:justify-start"><MapPin className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true"/>{profile.location}</p>
            <p className="mt-4 text-sm leading-relaxed text-slate-700 sm:text-base">{profile.heroDescription}</p>
            <div className="mt-5 flex flex-wrap justify-center gap-2 sm:justify-start">
              <button type="button" onClick={()=>window.dispatchEvent(new Event('open-hassaan-chat'))} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1D4ED8]">Connect with me <ArrowRight className="h-4 w-4" aria-hidden="true"/></button>
              {cv && <a href={cv} download className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 text-sm font-semibold text-[#081629]"><Download className="h-4 w-4" aria-hidden="true"/>{profile.cvLabel}</a>}
              {linkedin && <a href={linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 text-sm font-semibold text-[#081629]">LinkedIn <ArrowUpRight className="h-4 w-4" aria-hidden="true"/></a>}
            </div>
          </div>
        </div>
      </section>
      <LogoProofCarousel mode="personal" />
      <div className="mx-auto max-w-[1050px] px-4 py-6 sm:px-6 sm:py-9">
        {profile.achievements.length>0 && <section aria-label="Experience highlights" className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {profile.achievements.map((item,index)=><div key={index} className="rounded-xl border border-slate-200 bg-white p-3 sm:p-4"><p className="text-xl font-bold tracking-tight text-[#081629] sm:text-2xl">{item.value}</p><p className="mt-1 text-xs font-medium leading-snug text-slate-600">{item.label}</p></div>)}
        </section>}
        <section className="mt-6"><HeroPortfolioSlideshow /></section>
        <section className="mt-7">
          <div className="flex flex-wrap items-center justify-between gap-2"><h2 className="font-display text-xl font-bold text-[#081629] sm:text-2xl">Selected work</h2><Link to="/projects" className="inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-[#2563EB]">All projects <ArrowRight className="h-4 w-4" aria-hidden="true"/></Link></div>
          <div className="mt-3 grid gap-2 sm:grid-cols-3">
            {selected.map(project=><Link key={project.slug} to={'/projects/'+project.slug} className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 hover:border-[#2563EB] sm:flex-col sm:items-start">
              {project.thumbnail && <img src={resolveAssetUrl(project.thumbnail)} alt="" loading="lazy" className="h-16 w-20 shrink-0 rounded-md object-cover sm:h-28 sm:w-full" onError={e=>{e.currentTarget.style.display='none'}}/>}
              <span className="min-w-0 flex-1"><span className="block text-xs font-medium text-[#2563EB]">{project.category}</span><span className="mt-1 block text-sm font-semibold leading-snug text-[#081629]">{project.title}</span></span><ArrowRight className="h-4 w-4 shrink-0 text-[#2563EB]" aria-hidden="true"/>
            </Link>)}
          </div>
        </section>
        <section aria-label="More about Hassaan" className="mt-6 grid gap-2">
          <CompactDisclosure title="About me">
            <h2 className="font-semibold text-[#081629]">{about.headline}</h2>
            <p className="mt-2 text-sm text-slate-600">{profile.secondaryTagline}</p>
            <div className="mt-3 space-y-3">{profile.aboutSummary.map((paragraph,index)=><p key={index} className="text-sm leading-relaxed text-slate-700">{paragraph}</p>)}</div>
            <p className="mt-3 text-sm font-medium text-[#081629]">{profile.leadershipRole}</p>
          </CompactDisclosure>
          <CompactDisclosure title={about.timelineHeading}>
            <div className="space-y-3">{profile.timeline.map((entry,index)=><article key={index} className="rounded-lg border border-slate-200 p-4"><p className="text-xs font-semibold text-[#2563EB]">{entry.period} · {entry.organisation}</p><h3 className="mt-1 font-semibold text-[#081629]">{entry.role}</h3><p className="mt-2 text-sm leading-relaxed text-slate-600">{entry.description}</p><ul className="mt-2 space-y-1 text-xs text-slate-500">{entry.highlights.map((h,i)=><li key={i}>• {h}</li>)}</ul></article>)}</div>
          </CompactDisclosure>
          <CompactDisclosure title="Brands and industry experience">
            <div className="grid gap-3 sm:grid-cols-2">{(partners.marketedBrands||[]).map(brand=><article key={brand.id} className="rounded-lg border border-slate-200 p-3"><div className="flex items-center gap-2">{brand.logo && <img src={resolveAssetUrl(brand.logo)} alt="" loading="lazy" className="h-8 w-14 object-contain" onError={e=>{e.currentTarget.style.display='none'}}/>}<h3 className="font-semibold text-[#081629]">{brand.name}</h3></div><p className="mt-1 text-xs text-[#2563EB]">{brand.sector}</p><p className="mt-2 text-sm text-slate-600">{brand.scope}</p></article>)}</div>
          </CompactDisclosure>
          <Link to="/credentials" className="flex min-h-14 items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 font-semibold text-[#081629] hover:border-[#2563EB]">Education and certifications <ArrowRight className="h-5 w-5 text-[#2563EB]" aria-hidden="true"/></Link>
        </section>
      </div>
    </div>
  );
}
