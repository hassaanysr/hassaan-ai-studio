import { useEffect, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Award, BriefcaseBusiness, ChevronDown, Download, FolderKanban, Globe2, GraduationCap, Heart, MapPin, MessageCircle, Network, Sparkles, UserRound, Wrench } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';
import { usePageMeta } from '../hooks/usePageMeta';
import { resolveAssetUrl, sanitizeSafeUrl } from '../lib/mediaUtils';
import { CompactDisclosure } from '../components/CompactDisclosure';
import { LogoProofCarousel } from '../components/LogoProofCarousel';
import { HeroPortfolioSlideshow } from '../components/HeroPortfolioSlideshow';
import { LightboxModal } from '../components/LightboxModal';

const sections = [
  { id: 'introduction', label: 'Introduction', Icon: UserRound },
  { id: 'what-i-do', label: 'What I do', Icon: Wrench },
  { id: 'trusted-by', label: 'Trusted by teams', Icon: Network },
  { id: 'experience', label: 'Experience', Icon: BriefcaseBusiness },
  { id: 'marketed-brands', label: 'Marketed brands', Icon: Globe2 },
  { id: 'selected-work', label: 'Selected work', Icon: FolderKanban },
  { id: 'ongoing-projects', label: 'Ongoing projects', Icon: Sparkles },
  { id: 'certifications', label: 'Certifications', Icon: Award },
  { id: 'beyond-work', label: 'Beyond work & social', Icon: Heart },
  { id: 'freelance', label: 'Work with me', Icon: MessageCircle },
] as const;
type SectionId = typeof sections[number]['id'];
const primary = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]';
const secondary = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-[#081629] hover:border-blue-500 focus-visible:outline-2 focus-visible:outline-[#2563EB]';
const panel = 'min-w-0 break-words scroll-mt-36 rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 lg:scroll-mt-24';
function Section({ id, title, children }: { id: SectionId; title: string; children: ReactNode }) {
  return <section id={id} tabIndex={-1} aria-labelledby={id+'-title'} className={panel}>
    <h2 id={id+'-title'} className="mb-4 font-display text-xl font-bold tracking-tight text-[#081629] sm:text-2xl">{title}</h2>{children}
  </section>;
}
function external(raw: string | undefined) {
  const url = sanitizeSafeUrl(raw);
  return /^https?:\/\//i.test(url) && !/placeholder|example\.com/i.test(url) ? url : '';
}
function jump(id: SectionId) {
  const target = document.getElementById(id);
  if (!target) return;
  window.history.replaceState(window.history.state, '', '#'+id);
  target.scrollIntoView({ block: 'start', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
}
function SectionNavigation() {
  const [active, setActive] = useState<SectionId>('introduction');
  useEffect(() => {
    let scheduled = 0;
    const update = () => {
      cancelAnimationFrame(scheduled);
      scheduled = requestAnimationFrame(() => {
        const offset = window.innerWidth < 1024 ? 156 : 110;
        let current: SectionId = 'introduction';
        for (const {id} of sections) {
          if ((document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= offset) current = id;
        }
        if (window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) current = 'freelance';
        setActive(current);
      });
    };
    update();
    window.addEventListener('scroll', update, {passive:true});
    window.addEventListener('resize', update);
    const hash = window.location.hash.slice(1);
    const initial = sections.find(item => item.id === hash);
    const timer = initial ? window.setTimeout(()=>document.getElementById(initial.id)?.scrollIntoView({block:'start'}), 100) : undefined;
    return () => { cancelAnimationFrame(scheduled); window.clearTimeout(timer); window.removeEventListener('scroll',update); window.removeEventListener('resize',update); };
  }, []);
  return <>
    <nav aria-label="Portfolio sections" className="sticky top-16 z-30 -mx-3 flex items-center gap-2 border-b border-slate-200 bg-white/95 px-3 py-2 backdrop-blur lg:hidden">
      <div className="relative min-w-0 flex-1">
        <label htmlFor="portfolio-section" className="sr-only">Jump to a portfolio section</label>
        <select id="portfolio-section" value={active} onChange={e=>{ const id=e.target.value as SectionId; setActive(id); jump(id); }} className="min-h-11 w-full appearance-none rounded-xl border border-slate-200 bg-[#F8FAFC] py-2 pl-3 pr-8 text-sm font-semibold text-[#081629] focus-visible:outline-2 focus-visible:outline-[#2563EB]">
          {sections.map(({id,label})=><option key={id} value={id}>{label}</option>)}
        </select>
        <ChevronDown className="pointer-events-none absolute right-3 top-3.5 h-4 w-4 text-blue-600" />
      </div>
      <button className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-xl bg-[#081629] px-3 text-sm font-semibold text-white" onClick={()=>jump('freelance')}>Hire me <ArrowRight className="h-4 w-4" aria-hidden="true"/></button>
    </nav>
    <aside className="sticky top-20 hidden h-fit min-w-0 self-start lg:block">
      <nav aria-label="Portfolio sections" className="rounded-2xl border border-slate-200 bg-white p-2">
        <p className="px-3 py-2 text-xs font-semibold text-slate-500">Explore profile</p>
        {sections.map(({id,label,Icon})=><a key={id} href={'#'+id} onClick={e=>{e.preventDefault();jump(id);}} aria-current={active===id?'location':undefined} className={'flex min-h-11 items-center gap-2.5 rounded-lg px-3 text-sm font-medium '+(active===id?'bg-[#081629] text-white':'text-slate-600 hover:bg-blue-50 hover:text-blue-700')}><Icon className={'h-4 w-4 shrink-0 '+(active===id?'text-blue-300':'text-blue-600')} aria-hidden="true"/>{label}</a>)}
      </nav>
    </aside>
  </>;
}

export function AboutPage() {
  const { content: { profile, projects, partners, credentials, siteConfig, services } } = useSiteContent();
  const about = siteConfig.sections!.about;
  const seo = siteConfig.sections!.seo;
  usePageMeta({ title: seo.aboutTitle, description: seo.aboutDescription });
  const portrait = resolveAssetUrl(profile.portraitImage || partners.qsMinds.founderImage || partners.qsMinds.visionaryMinds?.find(m=>m.id==='mind-hassaan')?.portraitImage || '');
  const [failedPortrait, setFailedPortrait] = useState('');
  const [previewCert, setPreviewCert] = useState<{url:string; title:string}|null>(null);
  const cv = sanitizeSafeUrl(profile.cvUrl, {allowPdfDataUrl:true});
  const linkedin = external(siteConfig.contact.linkedinUrl) || 'https://www.linkedin.com/in/hassaan-yasir/';
  const social = [{label:'LinkedIn',url:linkedin}, ...(profile.socialProfiles || []).map(item=>({label:item.label.trim(),url:external(item.url)})).filter(item=>item.label&&item.url)];
  const socials = social.filter((item,index)=>social.findIndex(other=>other.url===item.url)===index);
  const selected = [...projects].sort((a,b)=>Number(b.featured)-Number(a.featured));
  const ongoing = projects.filter(p=>['qs-minds-business-consulting','qs-skillloop-digital-prototype','iicc-education-recruitment-marketing'].includes(p.slug));
  const chat = ()=>window.dispatchEvent(new Event('open-hassaan-chat'));
  const projectCard = (project: typeof projects[number]) => <Link key={project.slug} to={'/projects/'+project.slug} className="group flex min-w-0 items-center gap-3 rounded-xl border border-slate-200 p-3 hover:border-blue-500 sm:flex-col sm:items-start">
    {project.thumbnail && <img src={resolveAssetUrl(project.thumbnail)} alt="" loading="lazy" className="h-16 w-20 shrink-0 rounded-lg object-cover sm:h-32 sm:w-full" onError={e=>{e.currentTarget.style.display='none'}}/>}
    <span className="min-w-0 flex-1"><span className="block text-xs font-medium text-blue-700">{project.category}</span><span className="mt-1 block text-sm font-semibold leading-snug text-[#081629]">{project.title}</span></span><ArrowUpRight className="h-4 w-4 shrink-0 text-blue-600" aria-hidden="true"/>
  </Link>;
  return <div className="bg-[#F8FAFC]">
    <div className="mx-auto max-w-[1200px] px-3 pb-8 sm:px-6 lg:grid lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-6 lg:pt-6">
      <SectionNavigation/>
      <div className="min-w-0 space-y-3 pt-3 sm:space-y-5 lg:pt-0">
        <section id="introduction" tabIndex={-1} aria-labelledby="profile-name" className="min-w-0 scroll-mt-36 overflow-hidden rounded-2xl border border-slate-200 bg-white lg:scroll-mt-24">
          <div className="h-16 bg-[#081629] sm:h-24" style={{backgroundImage:'radial-gradient(ellipse at 85% 0%, #2563eb 0%, transparent 70%)'}}/>
          <div className="relative px-4 pb-5 sm:px-6 sm:pb-6">
            <div className="-mt-10 flex items-end justify-between gap-3 sm:-mt-14">
              <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-2xl border-4 border-white bg-[#E8F0FF] shadow-sm sm:h-32 sm:w-32">
                {portrait && portrait!==failedPortrait ? <img src={portrait} alt={profile.portraitAlt||profile.name} onError={()=>setFailedPortrait(portrait)} className="h-full w-full object-cover object-top" referrerPolicy="no-referrer" fetchPriority="high"/> : <UserRound className="h-12 w-12 text-[#2563EB]" aria-hidden="true"/>}
              </div>
              <span className="mb-1 flex max-w-[190px] items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-2 text-xs font-semibold leading-snug text-emerald-800"><span className="h-2 w-2 shrink-0 rounded-full bg-emerald-500"/>{profile.heroAvailabilityLabel || 'Open for freelance projects'}</span>
            </div>
            <h1 id="profile-name" className="mt-3 font-display text-3xl font-bold tracking-tight text-[#081629] sm:text-5xl">{profile.name}</h1>
            <p className="mt-1.5 font-semibold text-blue-700">{profile.title}</p>
            <p className="mt-1 text-sm text-slate-600">{profile.leadershipRole}</p>
            <p className="mt-1 text-xs leading-relaxed text-slate-500">{profile.education}</p>
            <p className="mt-2 flex items-center gap-1.5 text-xs text-slate-500"><MapPin className="h-4 w-4 text-blue-600" aria-hidden="true"/>{profile.location}</p>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-700 sm:text-base">{profile.heroDescription}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <button onClick={()=>jump('selected-work')} className={primary}>Explore my work <ArrowRight className="h-4 w-4"/></button>
              <button onClick={chat} className={secondary}>Connect with me</button>
              {cv && <a href={cv} download className={secondary}><Download className="h-4 w-4"/>{profile.cvLabel}</a>}
            </div>
            <div className="mt-4"><CompactDisclosure title="More about me"><h3 className="font-semibold text-[#081629]">{about.headline}</h3><p className="mt-2 text-sm text-slate-600">{profile.secondaryTagline}</p><div className="mt-3 space-y-3">{profile.aboutSummary.map((text,i)=><p key={i} className="text-sm leading-relaxed text-slate-700">{text}</p>)}</div></CompactDisclosure></div>
          </div>
        </section>
        <Section id="what-i-do" title="What I do">
          <div className="grid gap-2 sm:grid-cols-2">{(profile.heroSpecialties||[]).map(item=><div key={item} className="flex items-center gap-3 rounded-xl bg-[#F1F5F9] p-3 text-sm font-semibold text-[#081629]"><Wrench className="h-4 w-4 shrink-0 text-blue-600"/>{item.replace(/^\s*\d+[.)]\s*/, '')}</div>)}</div>
          <div className="mt-3"><CompactDisclosure title="Explore my capabilities"><div className="space-y-3">{services.map(service=><article key={service.id}><h3 className="text-sm font-semibold text-[#081629]">{service.title}</h3><p className="mt-1 text-sm leading-relaxed text-slate-600">{service.shortDescription}</p></article>)}</div></CompactDisclosure></div>
        </Section>
        <section id="trusted-by" tabIndex={-1} aria-label="Trusted by teams" className={panel}><LogoProofCarousel mode="personal" collection="trusted" compact /></section>
        <Section id="experience" title={about.timelineHeading || 'Professional experience'}>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">{profile.achievements.map((item,i)=><div key={i} className="rounded-xl bg-[#F1F5F9] p-3"><p className="font-display text-lg font-bold tracking-tight text-[#081629] sm:text-xl">{item.value}</p><p className="mt-1 text-xs leading-snug text-slate-600">{item.label}</p></div>)}</div>
          <div className="mt-4 space-y-2">
            {[...profile.timeline].reverse().map((entry,i)=><CompactDisclosure key={i} title={entry.role} hint={entry.organisation+' · '+entry.period}><p className="text-sm leading-relaxed text-slate-600">{entry.description}</p><ul className="mt-3 list-disc space-y-1 pl-4 text-sm text-slate-600">{entry.highlights.map((h,j)=><li key={j}>{h}</li>)}</ul></CompactDisclosure>)}
          </div>
          {!!credentials.exhibitions.length && <div className="mt-3"><CompactDisclosure title="Exhibition experience"><div className="space-y-3">{credentials.exhibitions.map(item=><article key={item.id}><h3 className="text-sm font-semibold text-[#081629]">{item.name}</h3><p className="text-xs text-slate-500">{item.location} · {item.year}</p><p className="mt-1 text-sm text-slate-600">{item.role}</p></article>)}</div></CompactDisclosure></div>}
        </Section>
        <section id="marketed-brands" tabIndex={-1} aria-label="Marketed brands" className={panel}><LogoProofCarousel mode="personal" collection="marketed" compact /></section>
        <Section id="selected-work" title="Selected work">
          <HeroPortfolioSlideshow/>
          <div className="mt-3 grid gap-2 sm:grid-cols-3">{selected.slice(0,3).map(projectCard)}</div>
          {selected.length>3 && <div className="mt-3"><CompactDisclosure title="View all portfolio projects" hint={selected.length+' projects'}><div className="grid gap-2 sm:grid-cols-2">{selected.slice(3).map(projectCard)}</div></CompactDisclosure></div>}
        </Section>
        <Section id="ongoing-projects" title="Ongoing projects">
          <Link to="/" className="mb-2 flex min-h-14 items-center gap-3 rounded-xl border border-slate-200 p-3 hover:border-blue-500"><Sparkles className="h-5 w-5 shrink-0 text-blue-600"/><span className="min-w-0 flex-1"><span className="block text-sm font-semibold text-[#081629]">Industrial AI Studio</span><span className="text-xs text-slate-600">Building AI tools for industrial marketing</span></span><ArrowUpRight className="h-4 w-4 text-blue-600"/></Link>
          <div className="grid gap-2">{ongoing.map(project=><Link key={project.slug} to={'/projects/'+project.slug} className="flex min-h-14 items-center gap-3 rounded-xl border border-slate-200 p-3 hover:border-blue-500"><FolderKanban className="h-5 w-5 shrink-0 text-blue-600"/><span className="min-w-0 flex-1"><span className="block text-sm font-semibold text-[#081629]">{project.title}</span><span className="mt-1 block text-xs leading-relaxed text-slate-600">{project.shortDescription}</span></span><ArrowRight className="h-4 w-4 shrink-0 text-blue-600"/></Link>)}</div>
        </Section>
        <Section id="certifications" title="Education & certifications">
          {credentials.education.map(item=><article key={item.id} className="mb-3 flex items-start gap-3 rounded-xl bg-[#F1F5F9] p-4"><GraduationCap className="h-6 w-6 shrink-0 text-blue-600"/><div><h3 className="text-sm font-semibold text-[#081629]">{item.degree}</h3><p className="mt-1 text-sm text-slate-600">{item.institution}</p></div></article>)}
          <div className="space-y-2">{credentials.certifications.map(cert=><CompactDisclosure key={cert.id} title={cert.title} hint={cert.provider+' · '+cert.status}><p className="text-sm text-slate-600">{cert.description}</p>{resolveAssetUrl(cert.certificateImage)&&<button className={secondary+' mt-3'} onClick={()=>setPreviewCert({url:resolveAssetUrl(cert.certificateImage),title:cert.title})}>View certificate</button>}{sanitizeSafeUrl(cert.certificatePdf,{allowPdfDataUrl:true})&&<a className={secondary+' mt-3'} href={sanitizeSafeUrl(cert.certificatePdf,{allowPdfDataUrl:true})} target="_blank" rel="noopener noreferrer">Open PDF <ArrowUpRight className="h-4 w-4"/></a>}</CompactDisclosure>)}</div>
          {!!credentials.academicAchievements.length && <div className="mt-3"><CompactDisclosure title="Academic achievements"><div className="space-y-3">{credentials.academicAchievements.map(item=><article key={item.id}><h3 className="text-sm font-semibold text-[#081629]">{item.title}</h3><p className="mt-1 text-sm text-slate-600">{item.description}</p></article>)}</div></CompactDisclosure></div>}
          <Link to="/credentials" className="mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-blue-700">All credential records <ArrowRight className="h-4 w-4"/></Link>
        </Section>
        <Section id="beyond-work" title="Beyond work & social">
          {profile.lifestyle && <p className="mb-4 whitespace-pre-line text-sm leading-relaxed text-slate-700">{profile.lifestyle}</p>}
          <div className="grid gap-2 sm:grid-cols-2">{socials.map(item=><a key={item.url} href={item.url} target="_blank" rel="noopener noreferrer" className="flex min-h-12 items-center justify-between gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-[#081629] hover:border-blue-500">{item.label}<ArrowUpRight className="h-4 w-4 text-blue-600"/></a>)}</div>
        </Section>
        <section id="freelance" tabIndex={-1} aria-labelledby="freelance-title" className="scroll-mt-36 rounded-2xl bg-[#081629] p-5 text-white sm:p-7 lg:scroll-mt-24">
          <p className="flex items-center gap-2 text-xs font-semibold text-emerald-300"><span className="h-2 w-2 rounded-full bg-emerald-400"/>{profile.heroAvailabilityLabel || 'Available for freelance work'}</p>
          <h2 id="freelance-title" className="mt-3 font-display text-2xl font-bold">Let's work together.</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">{profile.availability}</p>
          <div className="mt-4 flex flex-wrap gap-2"><button onClick={chat} className={primary}>Discuss a project <MessageCircle className="h-4 w-4"/></button><a href={linkedin} target="_blank" rel="noopener noreferrer" className={secondary}>LinkedIn <ArrowUpRight className="h-4 w-4"/></a><Link to="/contact?from=personal" className={secondary}>Project enquiry <ArrowRight className="h-4 w-4"/></Link></div>
        </section>
      </div>
    </div>
    <LightboxModal imageUrl={previewCert?.url||null} caption={previewCert?.title} onClose={()=>setPreviewCert(null)}/>
  </div>;
}
