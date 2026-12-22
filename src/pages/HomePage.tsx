import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Cpu,
  Download,
  Mail,
  MapPin,
  MessageSquare,
  User,
} from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';
import { usePageMeta } from '../hooks/usePageMeta';
import { resolveAssetUrl, sanitizeSafeUrl } from '../lib/mediaUtils';
import { ProjectCard } from '../components/ProjectCard';
import { ServiceCard } from '../components/ServiceCard';
import { BrandLogoSlideshow } from '../components/BrandLogoSlideshow';
import { IsometricPrismAccent } from '../components/IsometricPrismAccent';
import { HeroPortfolioSlideshow } from '../components/HeroPortfolioSlideshow';
import { TrustedLogosBar } from '../components/TrustedLogosBar';
import { AIStudioTools } from '../components/AIStudioTools';
import { RevealOnScroll } from '../components/RevealOnScroll';

export function HomePage() {
  const {
    content: { profile, projects, services, partners, siteConfig },
  } = useSiteContent();
  const [portraitFailed, setPortraitFailed] = useState(false);

  const sections = siteConfig.sections!;
  const home = sections.home;
  const studio = sections.aiStudio;
  const seo = sections.seo;

  usePageMeta({
    title: seo.homeTitle,
    description: seo.homeDescription,
    keywords: seo.homeKeywords,
  });

  const featuredProjects = projects.filter((p) => p.featured).slice(0, 3);
  const safeCvUrl = sanitizeSafeUrl(profile.cvUrl, { allowPdfDataUrl: true });
  const safeLinkedinUrl = sanitizeSafeUrl(siteConfig.contact.linkedinUrl);
  const hasRealCv = Boolean(safeCvUrl);
  const specialties = profile.heroSpecialties || [];
  const founderMind = partners.qsMinds.visionaryMinds?.find(
    (m) => m.id === 'mind-hassaan'
  );
  const rawPortrait =
    profile.portraitImage?.trim() ||
    partners.qsMinds.founderImage?.trim() ||
    founderMind?.portraitImage?.trim() ||
    '';
  const resolvedPortrait = resolveAssetUrl(rawPortrait);
  const hasPortrait = Boolean(resolvedPortrait) && !portraitFailed;

  const openChatDrawer = () => {
    window.dispatchEvent(new CustomEvent('open-hassaan-chat'));
  };

  return (
    <div>
      <section className="studio-premium-surface relative overflow-hidden border-b border-[#203655]">
        <div className="mx-auto grid max-w-[1200px] items-center gap-8 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-[1.1fr_1fr] lg:gap-12 lg:px-8 lg:py-18">
          <div className="min-w-0">
            <p className="mb-4 inline-flex items-center gap-2 text-sm font-semibold text-[#93C5FD]"><Cpu className="h-4 w-4" aria-hidden="true" />{studio.productName} <span className="text-slate-400">by {profile.name}</span></p>
            <h1 className="max-w-[19ch] font-display text-[clamp(2.5rem,5vw,4.4rem)] font-bold leading-[1.04] tracking-[-0.045em] text-white">{studio.heroHeadline}</h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">{studio.heroIntro}</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link to="/ai-studio/assessment" className="inline-flex min-h-12 items-center justify-center gap-3 rounded-lg bg-[#2563EB] px-6 py-3 font-semibold text-white shadow-lg hover:bg-[#1D4ED8]">{studio.assessmentCta}<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
              <Link to="/ai-studio" className="inline-flex min-h-12 items-center justify-center gap-3 rounded-lg border border-[#526580] bg-white/5 px-6 py-3 font-semibold text-white hover:bg-white/10">{studio.exploreLabel}</Link>
            </div>
            <p className="mt-3 text-xs text-[#93C5FD]">Free self-assessment · Instant recommendations · No sign-in</p>
            {specialties.length > 0 && <div className="mt-6 flex flex-wrap gap-2">{specialties.map((item, idx) => <span key={idx} className="rounded-md border border-slate-700 bg-[#0B1930] px-3 py-1.5 text-xs font-medium text-slate-300">{item}</span>)}</div>}
            <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[#324761] pt-5">
              <Link to="/about" className="flex min-w-0 items-center gap-3">
                <span className="grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-full border-2 border-[#38BDF8] bg-[#0B1930]">
                  {hasPortrait ? <img src={resolvedPortrait} alt={profile.portraitAlt} onError={() => setPortraitFailed(true)} referrerPolicy="no-referrer" className="h-full w-full object-cover object-top" /> : <User className="h-6 w-6 text-[#60A5FA]" aria-hidden="true" />}
                </span>
                <span className="min-w-0"><span className="block font-semibold text-white">{profile.name}</span><span className="block text-xs leading-relaxed text-slate-300">{profile.title}</span></span>
              </Link>
              <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-[#93C5FD]">
                <button type="button" onClick={openChatDrawer} className="inline-flex min-h-11 items-center gap-1.5 hover:underline"><MessageSquare className="h-4 w-4" aria-hidden="true" />{profile.heroChatCtaLabel || 'Chat & Discuss'}</button>
                {hasRealCv && <a href={safeCvUrl} download className="inline-flex min-h-11 items-center gap-1.5 hover:underline"><Download className="h-4 w-4" aria-hidden="true" />{profile.cvLabel}</a>}
              </div>
            </div>
            <p className="mt-2 flex items-center gap-1.5 text-xs text-slate-400"><MapPin className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />{profile.location} · GCC &amp; Global Remote</p>
          </div>
          <div className="min-w-0 overflow-hidden rounded-xl shadow-[0_18px_50px_-20px_rgba(11,25,48,0.55)]"><HeroPortfolioSlideshow /></div>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-[1200px] items-center gap-5 px-4 py-7 sm:px-6 lg:grid-cols-[1fr_auto] lg:px-8">
          <div>
            <h2 className="font-display text-xl font-bold tracking-tight text-[#081629] sm:text-2xl">{profile.primaryTagline}</h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600">{profile.heroDescription}</p>
            {profile.heroAvailabilityLabel && <p className="mt-2 text-xs font-semibold text-[#2563EB]">{profile.heroAvailabilityLabel}</p>}
          </div>
          <Link to="/contact" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-slate-300 px-5 py-3 text-sm font-semibold text-[#081629] hover:border-[#2563EB]">{profile.heroPrimaryCtaLabel || studio.proposalLabel}<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
        </div>
      </section>

      {/* Header Logo Strip: "Work trusted by teams at" — Logos Only Moving Right-to-Left */}
      <TrustedLogosBar />

      {/* Proven Impact KPI Strip */}
      <section
        aria-label="Industrial marketing track record"
        className="border-b border-slate-200 bg-[#F1F5F9]"
      >
        <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <div className="grid grid-cols-2 gap-px border border-slate-200 bg-slate-200 lg:grid-cols-4">
              {profile.achievements.map((item) => (
                <div key={item.label} className="bg-white p-5 sm:p-6">
                  <p className="font-display text-2xl font-bold tabular-nums text-[#0B1930] sm:text-3xl">
                    {item.value}
                  </p>
                  <p className="mt-1 font-display text-xs font-semibold text-[#2563EB] sm:text-sm">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </RevealOnScroll>
        </div>
      </section>

      <AIStudioTools />

      {/* Expertise & Freelance Industrial Engagement Tracks */}
      <section
        id="services"
        className="scroll-mt-20 border-b border-slate-200 bg-white py-12 lg:py-16"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold text-[#2563EB]">
                  {home.servicesEyebrow}
                </p>
                <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#0B1930] sm:text-3xl">
                  {home.servicesHeading}
                </h2>
              </div>
              <Link
                to="/services"
                className="inline-flex min-h-[44px] sm:min-h-[36px] items-center gap-2 text-sm font-semibold text-[#0B1930] transition-colors hover:text-[#2563EB]"
              >
                <span>{home.servicesLinkLabel}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delayMs={80} className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Freelance Engagement Sprint Panel */}
            <div className="flex flex-col justify-between rounded-xl border border-slate-800 bg-[#0B1930] p-6 text-white sm:p-8 lg:col-span-5">
              <div>
                <div className="flex items-center justify-between">
                  <Cpu className="h-5 w-5 text-[#38BDF8]" />
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#60A5FA]">
                    <Briefcase className="h-3.5 w-3.5" />
                    <span>{home.freelanceBadge}</span>
                  </span>
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-white sm:text-2xl">
                  {home.freelanceHeading}
                </h3>

                <div className="mt-6 space-y-4 divide-y divide-slate-800">
                  {home.freelanceTracks.map((track) => (
                    <div key={track.code} className="pt-4 first:pt-0">
                      <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                        <span className="font-display text-[#38BDF8]">
                          {track.code}. {track.title}
                        </span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-slate-300">
                        {track.scope}
                      </p>
                      <p className="mt-1 text-[11px] font-medium text-slate-400">
                        {track.timeline}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-7 flex flex-col gap-3 border-t border-slate-800 pt-5 sm:flex-row">
                <button
                  type="button"
                  onClick={openChatDrawer}
                  className="industrial-btn-3d inline-flex min-h-[48px] sm:min-h-[42px] w-full sm:w-auto items-center justify-center gap-2 rounded-sm bg-[#2563EB] px-5 py-2.5 text-sm sm:text-xs font-semibold text-white hover:bg-[#1D4ED8]"
                >
                  <MessageSquare className="h-4 w-4 sm:h-3.5 sm:w-3.5" />
                  <span>{home.freelanceDiscussLabel}</span>
                </button>
                <Link
                  to="/contact"
                  className="inline-flex min-h-[48px] sm:min-h-[42px] w-full sm:w-auto items-center justify-center rounded-sm border border-slate-600 px-5 py-2.5 text-sm sm:text-xs font-semibold text-white transition-colors hover:border-white"
                >
                  {home.freelanceProposalLabel}
                </Link>
              </div>
            </div>

            {/* Compact Client Services Grid */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
              {services.map((service) => (
                <ServiceCard key={service.id} service={service} compact />
              ))}
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* Auto-Moving Corporate Brands Marketed */}
      <section
        id="brands"
        aria-label="Corporate brands marketed"
        className="scroll-mt-20 border-b border-slate-200 bg-[#F1F5F9] py-12 lg:py-14"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <BrandLogoSlideshow
              filterMode="marketed"
              showTabs={false}
              eyebrow={home.brandsEyebrow}
              heading={home.brandsHeading}
              fadeSurface="slate"
            />
          </RevealOnScroll>
        </div>
      </section>

      {/* Featured Case Studies */}
      <section
        id="projects"
        className="scroll-mt-20 border-b border-slate-200 bg-white py-12 lg:py-16"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold text-[#2563EB]">
                  {home.projectsEyebrow}
                </p>
                <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#0B1930] sm:text-3xl">
                  {home.projectsHeading}
                </h2>
              </div>
              <Link
                to="/projects"
                className="inline-flex min-h-[44px] sm:min-h-[36px] items-center gap-2 text-sm font-semibold text-[#0B1930] transition-colors hover:text-[#2563EB]"
              >
                <span>Explore All {projects.length} Projects</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delayMs={80} className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </RevealOnScroll>
        </div>
      </section>

      {/* Vision Behind QS Minds */}
      <section
        id="qs-minds-vision"
        className="scroll-mt-20 border-b border-slate-200 bg-[#0B1930] py-12 text-white lg:py-16"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <RevealOnScroll className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="text-xs font-semibold text-[#60A5FA]">
                {home.visionEyebrow}
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white [text-wrap:balance] sm:text-3xl">
                {home.visionHeading}
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">
                {partners.qsMinds.vision}
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <Link
                  to="/about"
                  className="industrial-btn-3d inline-flex min-h-[48px] sm:min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-sm bg-[#2563EB] px-6 py-3 sm:py-2.5 text-sm font-semibold text-white hover:bg-[#1D4ED8]"
                >
                  <span>{home.visionPrimaryLabel}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/contact?service=QS%20Minds%20Corporate%20Collaboration"
                  className="inline-flex min-h-[48px] sm:min-h-[44px] w-full sm:w-auto items-center justify-center rounded-sm border border-slate-600 px-6 py-3 sm:py-2.5 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-slate-900"
                >
                  {home.visionSecondaryLabel}
                </Link>
                <Link to="/qs-minds" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#93C5FD] hover:underline">QS Minds <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
              </div>
            </div>

            <div className="lg:col-span-4">
              <IsometricPrismAccent />
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* Final Client Connect CTA */}
      <section id="inquiry" className="scroll-mt-20 bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <div className="flex flex-col justify-between gap-6 rounded-xl border border-slate-200 bg-[#F1F5F9] p-6 sm:p-10 lg:flex-row lg:items-center">
              <div className="max-w-xl">
                <p className="text-xs font-semibold text-[#2563EB]">
                  {home.ctaEyebrow}
                </p>
                <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#0B1930] sm:text-3xl">
                  {home.ctaHeading}
                </h2>
                <p className="mt-2 text-sm text-[#334155]">
                  {home.ctaDescription}
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={openChatDrawer}
                  className="industrial-btn-3d inline-flex min-h-[50px] sm:min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-sm bg-[#2563EB] px-6 py-3 text-[15px] sm:text-sm font-semibold text-white whitespace-nowrap hover:bg-[#1D4ED8]"
                >
                  <MessageSquare className="h-4 w-4" />
                  <span>{home.ctaChatLabel}</span>
                </button>
                <Link
                  to="/contact"
                  className="industrial-btn-navy-3d inline-flex min-h-[50px] sm:min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-sm bg-[#0B1930] px-6 py-3 text-[15px] sm:text-sm font-semibold text-white whitespace-nowrap hover:bg-slate-800"
                >
                  <Mail className="h-4 w-4" />
                  <span>{home.ctaBriefLabel}</span>
                </Link>
                {safeLinkedinUrl && <a
                  href={safeLinkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] sm:min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-sm border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#0B1930] whitespace-nowrap transition-colors hover:border-[#0B1930]"
                >
                  <span>{home.ctaLinkedinLabel}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>}
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>
    </div>
  );
}

