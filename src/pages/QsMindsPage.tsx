import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Building2, Mail, MessageCircle, UserRound } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';
import { usePageMeta } from '../hooks/usePageMeta';
import { resolveAssetUrl, sanitizeSafeUrl } from '../lib/mediaUtils';
import { CompactDisclosure } from '../components/CompactDisclosure';

const QS_LOGO = '/assets/aistudio/Picture1_b0f49edf.png';
const QS_POSTER = '/assets/images/qs-minds-hero-poster.jpg';
export function QsMindsPage() {
  const { content: { siteConfig, partners: { qsMinds, businessPartnerNetwork } } } = useSiteContent();
  const seo = siteConfig.sections!.seo;
  usePageMeta({ title: seo.qsMindsTitle, description: seo.qsMindsDescription });
  const contact = qsMinds.contact;
  const phone = (contact?.whatsappNumber || '').replace(/\D/g,'');
  const whatsapp = phone && phone !== '923000000000' ? 'https://wa.me/'+phone : '';
  const linkedin = sanitizeSafeUrl(contact?.linkedinUrl);
  const email = contact?.email?.trim();
  const video = sanitizeSafeUrl(qsMinds.heroVideoUrl);
  return (
    <div className="bg-[#F8FAFC]">
      <section className="relative overflow-hidden bg-[#081629] text-white">
        <img src={QS_POSTER} alt="" className="absolute inset-0 h-full w-full object-cover opacity-25" aria-hidden="true"/>
        <div className="absolute inset-0 bg-gradient-to-r from-[#081629] via-[#081629]/90 to-[#081629]/55" aria-hidden="true"/>
        <div className="relative mx-auto max-w-[1050px] px-4 py-8 sm:px-6 sm:py-12">
          <img src={QS_LOGO} alt="QS Minds" className="h-11 w-auto max-w-[200px] rounded-md bg-white px-3 py-1 object-contain"/>
          <h1 className="mt-4 max-w-xl font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">{qsMinds.heading}</h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">{qsMinds.summary}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {email && <a href={'mailto:'+email+'?subject='+encodeURIComponent('QS Minds consultation enquiry')} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-5 text-sm font-semibold text-white hover:bg-[#1D4ED8]"><Mail className="h-4 w-4" aria-hidden="true"/>Connect with QS Minds</a>}
            {whatsapp && <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-lg border border-slate-500 px-4 text-sm font-semibold text-white"><MessageCircle className="h-4 w-4" aria-hidden="true"/>WhatsApp</a>}
            {linkedin && <a href={linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-lg border border-slate-500 px-4 text-sm font-semibold text-white">LinkedIn <ArrowUpRight className="h-4 w-4" aria-hidden="true"/></a>}
          </div>
        </div>
      </section>
      <div className="mx-auto max-w-[1050px] px-4 py-7 sm:px-6 sm:py-9">
        <section>
          <h2 className="font-display text-xl font-bold tracking-tight text-[#081629] sm:text-2xl">Why connect with QS Minds?</h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600">{qsMinds.vision}</p>
          <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">{qsMinds.areasOfExpertise.map(area=><div key={area.title} className="rounded-lg border border-slate-200 bg-white p-3"><p className="text-xs font-semibold leading-snug text-[#081629] sm:text-sm">{area.title}</p></div>)}</div>
        </section>
        <section className="mt-6">
          <h2 className="font-display text-xl font-bold text-[#081629] sm:text-2xl">Business partners</h2>
          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">{businessPartnerNetwork.map(partner=><article key={partner.id} className="flex min-w-0 flex-col rounded-xl border border-slate-200 bg-white p-3">
            <div className="flex h-12 items-center justify-center">{partner.logo?<img src={resolveAssetUrl(partner.logo)} alt={partner.name+' logo'} className="max-h-11 max-w-full object-contain" loading="lazy" onError={e=>{e.currentTarget.style.display='none'}}/>:<Building2 className="h-6 w-6 text-[#2563EB]" aria-hidden="true"/>}</div><h3 className="mt-2 text-sm font-semibold leading-snug text-[#081629]">{partner.name}</h3><p className="mt-1 text-xs leading-snug text-slate-600">{partner.sector}</p>
          </article>)}</div>
        </section>
        <section aria-label="More about QS Minds" className="mt-6 grid gap-2">
          <CompactDisclosure title="Meet our leadership">
            <div className="grid gap-3 sm:grid-cols-2">{(qsMinds.visionaryMinds||[]).map(member=>{
              const url = sanitizeSafeUrl(member.linkedinUrl);
              const portrait = resolveAssetUrl(member.portraitImage || (member.id==='mind-hassaan'?qsMinds.founderImage:''));
              return <article key={member.id} className="rounded-lg border border-slate-200 p-3"><div className="flex items-center gap-3"><div className="grid h-14 w-14 shrink-0 place-items-center overflow-hidden rounded-lg bg-blue-50">{portrait?<img src={portrait} alt={member.name} loading="lazy" className="h-full w-full object-cover object-top" onError={e=>{e.currentTarget.style.display='none'}}/>:<UserRound className="h-6 w-6 text-[#2563EB]" aria-hidden="true"/>}</div><div className="min-w-0"><h3 className="text-sm font-semibold text-[#081629]">{member.name}</h3><p className="text-xs font-medium text-[#2563EB]">{member.role}</p><p className="text-xs text-slate-500">{member.domain}</p></div></div><p className="mt-3 text-sm leading-relaxed text-slate-600">{member.introduction}</p>{url&&<a href={url} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex min-h-9 items-center gap-1 text-xs font-semibold text-[#2563EB]">LinkedIn <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true"/></a>}</article>;
            })}</div>
          </CompactDisclosure>
          <CompactDisclosure title="Areas of expertise">
            <div className="grid gap-3 sm:grid-cols-2">{qsMinds.areasOfExpertise.map(area=><article key={area.title} className="rounded-lg bg-[#F8FAFC] p-3"><h3 className="font-semibold text-[#081629]">{area.title}</h3><p className="mt-1 text-sm leading-relaxed text-slate-600">{area.description}</p></article>)}</div>
          </CompactDisclosure>
          <CompactDisclosure title="How we work">
            <div className="grid gap-3 sm:grid-cols-3">{qsMinds.executionModel.map(phase=><article key={phase.step} className="rounded-lg bg-[#F8FAFC] p-3"><h3 className="font-semibold text-[#081629]">{phase.title}</h3><p className="mt-1 text-sm text-slate-600">{phase.description}</p></article>)}</div>
          </CompactDisclosure>
          <CompactDisclosure title="Partner details">
            <div className="grid gap-3 sm:grid-cols-2">{businessPartnerNetwork.map(partner=>{const url=sanitizeSafeUrl(partner.website); return <article key={partner.id} className="rounded-lg border border-slate-200 p-3"><h3 className="font-semibold text-[#081629]">{partner.name}</h3><p className="mt-1 text-sm leading-relaxed text-slate-600">{partner.relationship}</p>{url&&<a href={url} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex min-h-9 items-center gap-1 text-xs font-semibold text-[#2563EB]">Visit partner <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true"/></a>}</article>})}</div>
          </CompactDisclosure>
          {video && <CompactDisclosure title="Discover QS Minds"><video controls preload="none" playsInline poster={QS_POSTER} className="w-full rounded-lg"><source src={video} type="video/mp4"/></video></CompactDisclosure>}
        </section>
        {email && <a href={'mailto:'+email+'?subject='+encodeURIComponent('QS Minds business consultation')} className="mt-5 flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#081629] px-5 py-3 text-sm font-semibold text-white sm:w-fit">Discuss a consultation <ArrowRight className="h-4 w-4" aria-hidden="true"/></a>}
      </div>
    </div>
  );
}
