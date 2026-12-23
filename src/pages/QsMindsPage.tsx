import { useState } from 'react';
import { ArrowRight, ArrowUpRight, BriefcaseBusiness, HeartHandshake, Mail, MessageCircle, Network, Play, UsersRound, Workflow } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';
import { usePageMeta } from '../hooks/usePageMeta';
import { resolveAssetUrl, sanitizeSafeUrl } from '../lib/mediaUtils';
import { CompactDisclosure } from '../components/CompactDisclosure';
import { LogoProofCarousel } from '../components/LogoProofCarousel';
import { PageShell, PageSection, pagePanel, pagePrimary, pageSecondary, jumpToSection } from '../components/PageShell';
import { restoreTeamProfiles } from '../lib/teamProfiles';
import type { VisionaryMindItem } from '../types/content';

const QS_LOGO='/assets/aistudio/Picture1_b0f49edf.png';
const QS_POSTER='/assets/images/qs-minds-hero-poster.jpg';
const sections=[
 {id:'qs-intro',label:'Introduction',Icon:HeartHandshake},
 {id:'qs-leadership',label:'Our leadership',Icon:UsersRound},
 {id:'qs-expertise',label:'Consulting expertise',Icon:BriefcaseBusiness},
 {id:'qs-partners',label:'Business partners',Icon:Network},
 {id:'qs-process',label:'How we work',Icon:Workflow},
 {id:'qs-story',label:'Our vision',Icon:Play},
 {id:'qs-contact',label:'Book a consultation',Icon:MessageCircle},
] as const;
function ProfileCard({member,portrait}: {member:VisionaryMindItem;portrait:string}) {
 const [failed,setFailed]=useState('');
 const url=sanitizeSafeUrl(member.linkedinUrl);
 const initials=member.initials||member.name.split(/\s+/).slice(0,2).map(p=>p[0]).join('').toUpperCase();
 return <article className="min-w-0 overflow-hidden rounded-xl border border-slate-200 bg-white">
   <div className="relative aspect-[4/5] max-h-72 w-full overflow-hidden bg-gradient-to-br from-[#E7F0FF] to-white">
     {portrait&&portrait!==failed?<img src={portrait} alt={member.name+' — '+member.role} loading="lazy" decoding="async" className={portrait.endsWith("/team/hassaan-yasir.webp")?"h-full w-full object-contain":"h-full w-full object-cover object-top"} onError={()=>setFailed(portrait)} referrerPolicy="no-referrer"/>:<div className="grid h-full place-items-center"><span className="grid h-20 w-20 place-items-center rounded-full border border-blue-200 bg-white text-2xl font-bold text-[#081629]">{initials}</span></div>}
   </div>
   <div className="p-3 sm:p-4"><h3 className="font-display text-base font-bold leading-tight text-[#081629]">{member.name}</h3><p className="mt-1 text-sm font-semibold leading-snug text-blue-700">{member.role}</p><p className="mt-1 text-xs leading-snug text-slate-500">{member.domain}</p>
   <details className="mt-2 group"><summary className="cursor-pointer text-sm font-semibold text-blue-700">View profile</summary><p className="mt-2 text-sm leading-relaxed text-slate-600">{member.introduction}</p>{/^https?:\/\//i.test(url)&&!url.includes('placeholder')&&<a href={url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-blue-700">LinkedIn <ArrowUpRight className="h-4 w-4"/></a>}</details></div>
 </article>;
}
export function QsMindsPage() {
 const {content:{siteConfig,profile,partners:{qsMinds}}}=useSiteContent();
 const seo=siteConfig.sections!.seo;
 usePageMeta({title:seo.qsMindsTitle,description:seo.qsMindsDescription});
 const team=restoreTeamProfiles(qsMinds.visionaryMinds);
 const phone=(qsMinds.contact?.whatsappNumber||'').replace(/\D/g,'');
 const whatsapp='https://wa.me/'+(phone&&phone!=='923000000000'?phone:'923039077703')+'?text='+encodeURIComponent('Hello QS Minds, I would like to discuss a business consultation.');
 const email=qsMinds.contact?.email?.trim();
 const mail=email&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)&&!email.includes('example.')?'mailto:'+email+'?subject='+encodeURIComponent('QS Minds consultation enquiry'):'';
 const linkedin=sanitizeSafeUrl(qsMinds.contact?.linkedinUrl);
 const video=sanitizeSafeUrl(qsMinds.heroVideoUrl);
 return <PageShell sections={sections} ctaLabel="Consult now" ctaTarget="qs-contact">
   <section id="qs-intro" tabIndex={-1} className="relative scroll-mt-36 overflow-hidden rounded-2xl bg-[#081629] p-5 text-white sm:p-8 lg:scroll-mt-24">
     <img src={QS_POSTER} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover opacity-20"/>
     <div className="absolute inset-0 bg-gradient-to-r from-[#081629] to-[#081629]/65" aria-hidden="true"/>
     <div className="relative"><img src={QS_LOGO} alt="QS Minds" className="h-12 max-w-[190px] rounded-lg bg-white px-3 py-1 object-contain" onError={e=>{e.currentTarget.style.display='none';}}/>
       <h1 className="mt-4 max-w-2xl font-display text-3xl font-bold tracking-tight sm:text-5xl">QS Minds</h1><h2 className="mt-2 max-w-xl text-xl font-semibold text-blue-100">{qsMinds.heading}</h2><p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-200 sm:text-base">{qsMinds.summary}</p>
       <div className="mt-5 flex flex-wrap gap-2"><a href={whatsapp} target="_blank" rel="noopener noreferrer" className={pagePrimary}>Book a consultation <MessageCircle className="h-4 w-4"/></a><a href="#qs-leadership" onClick={e=>{e.preventDefault();jumpToSection('qs-leadership');}} className={pageSecondary}>Meet our team <ArrowRight className="h-4 w-4"/></a></div>
     </div>
   </section>
   <PageSection id="qs-leadership" title="Meet the minds behind QS Minds">
     <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-3">{team.map((member,i)=><ProfileCard key={member.id+'-'+i} member={member} portrait={resolveAssetUrl((member.name.toLowerCase()==='hassaan yasir'&&(member.portraitImage?.endsWith('/team/hassaan-yasir.webp')||!member.portraitImage))?(qsMinds.founderImage||profile.portraitImage||member.portraitImage):member.portraitImage)}/>)}</div>
   </PageSection>
   <PageSection id="qs-expertise" title="Business consultation & execution services">
     <div className="grid gap-2 sm:grid-cols-2">{qsMinds.areasOfExpertise.map(area=><article key={area.title} className="rounded-xl bg-slate-50 p-4"><h3 className="text-base font-bold text-[#081629]">{area.title}</h3><p className="mt-1 text-sm leading-relaxed text-slate-600">{area.description}</p><a href={whatsapp.split('?')[0]+'?text='+encodeURIComponent('Hello QS Minds, I would like to discuss '+area.title)} target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-blue-700">Discuss expertise <ArrowUpRight className="h-4 w-4"/></a></article>)}</div>
   </PageSection>
   <section id="qs-partners" tabIndex={-1} aria-label="Business partners" className={pagePanel}><LogoProofCarousel mode="partners" compact/></section>
   <PageSection id="qs-process" title="How we work">
     <div className="grid gap-3 sm:grid-cols-3">{qsMinds.executionModel.map(phase=><article key={phase.step} className="rounded-xl bg-slate-50 p-4"><Workflow className="h-5 w-5 text-blue-600" aria-hidden="true"/><h3 className="mt-2 font-semibold text-[#081629]">{phase.title}</h3><p className="mt-1 text-sm leading-relaxed text-slate-600">{phase.description}</p></article>)}</div>
   </PageSection>
   <PageSection id="qs-story" title="Our vision"><p className="text-sm leading-relaxed text-slate-700 sm:text-base">{qsMinds.vision}</p>{video&&<div className="mt-3"><CompactDisclosure title="Discover QS Minds"><video controls preload="none" playsInline poster={QS_POSTER} className="w-full rounded-xl"><source src={video} type="video/mp4"/></video></CompactDisclosure></div>}</PageSection>
   <section id="qs-contact" tabIndex={-1} className="scroll-mt-36 rounded-2xl bg-[#081629] p-5 text-white sm:p-7 lg:scroll-mt-24"><h2 className="font-display text-2xl font-bold">Your next business decision starts here.</h2><p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-300">Connect with QS Minds for an initial discussion, then agree on the scope of consultation or execution services.</p><div className="mt-4 flex flex-wrap gap-2"><a href={whatsapp} target="_blank" rel="noopener noreferrer" className={pagePrimary}>WhatsApp <MessageCircle className="h-4 w-4"/></a>{mail&&<a href={mail} className={pageSecondary}>Email <Mail className="h-4 w-4"/></a>}{/^https?:\/\//i.test(linkedin)&&<a href={linkedin} target="_blank" rel="noopener noreferrer" className={pageSecondary}>LinkedIn <ArrowUpRight className="h-4 w-4"/></a>}</div></section>
 </PageShell>;
}
