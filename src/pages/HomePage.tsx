import { Fragment, useState } from 'react';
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
import { RevealOnScroll } from '../components/RevealOnScroll';

export function HomePage() {
  const {
    content: { profile, projects, services, partners, siteConfig },
  } = useSiteContent();
  const [portraitFailed, setPortraitFailed] = useState(false);

  const sections = siteConfig.sections!;
  const home = sections.home;
  const seo = sections.seo;

  usePageMeta({
    title: seo.homeTitle,
    description: seo.homeDescription,
    keywords: seo.homeKeywords,
  });

  const featuredProjects = projects.filter((p) => p.featured).slice(0, 3);
  const safeCvUrl = sanitizeSafeUrl(profile.cvUrl, { allowPdfDataUrl: true });
  const safeLinkedinUrl = sanitizeSafeUrl(siteConfig.contact.linkedinUrl) || '#';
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
      {/* AI Studio for Industrial Marketing — Minimal Hero & Auto Portfolio Slideshow */}
      <section className="studio-cad-surface relative overflow-hidden border-b border-slate-200 bg-white">
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.04]"
        >
          <defs>
            <pattern
              id="hero-isometric-cad"
              width="48"
              height="48"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 48 0 L 0 0 0 48 M 0 48 L 48 0"
                fill="none"
                stroke="#0B1930"
                strokeWidth="0.8"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hero-isometric-cad)" />
        </svg>

        <div className="relative z-10 mx-auto max-w-[1200px] px-4 py-7 sm:px-6 sm:py-9 lg:px-8 lg:py-11">
          <div className="grid grid-cols-1 items-stretch gap-7 lg:grid-cols-12 lg:gap-10">
            {/* Left Column: Enlarged Circular Founder Portrait & Responsive Value Proposition */}
            <div className="flex flex-col items-center justify-center text-center lg:col-span-7 lg:items-start lg:text-left">
              <div className="flex flex-col items-center gap-4 text-center lg:flex-row lg:items-center lg:gap-6 lg:text-left">
                <div className="shrink-0 rounded-full bg-gradient-to-br from-[#2563EB] via-[#38BDF8] to-[#0B1930] p-1 shadow-[0_14px_30px_-10px_rgba(37,99,235,0.45)]">
                  <div className="relative flex h-32 w-32 items-center justify-center overflow-hidden rounded-full bg-[#0B1930] ring-2 ring-white sm:h-36 sm:w-36 lg:h-40 lg:w-40">
                    {hasPortrait ? (
                      <img
                        src={resolvedPortrait}
                        alt={profile.portraitAlt}
                        onError={() => setPortraitFailed(true)}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover object-[center_18%]"
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center text-slate-300">
                        <User className="h-11 w-11 text-[#60A5FA] sm:h-12 sm:w-12" strokeWidth={1.5} />
                        <span className="mt-1 font-display text-xs font-bold tracking-wider text-slate-300">
                          HY
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold tracking-wide text-[#2563EB] sm:text-[13px]">
                    {siteConfig.siteName}
                  </p>
                  <p className="mt-1 font-display text-xl font-bold leading-tight tracking-tight text-[#0B1930] sm:text-2xl">
                    {profile.name}
                  </p>
                  <p className="mt-1 text-sm font-medium leading-snug text-slate-600">
                    {profile.title}
                  </p>
                  {profile.heroAvailabilityLabel && (
                    <p className="mt-1.5 text-xs font-semibold leading-snug text-[#0B1930] sm:text-[13px]">
                      {profile.heroAvailabilityLabel}
                    </p>
                  )}
                </div>
              </div>

              <h1 className="mx-auto mt-4 max-w-[22ch] font-display text-[clamp(1.75rem,3.4vw,2.9rem)] font-bold leading-[1.12] tracking-tight text-[#0B1930] [text-wrap:balance] sm:mt-5 lg:mx-0">
                {profile.primaryTagline}
              </h1>

              <p className="mx-auto mt-3 max-w-[54ch] text-[15px] leading-[1.65] text-[#334155] sm:mt-3.5 sm:text-base lg:mx-0 lg:text-[17px]">
                {profile.heroDescription}
              </p>

              {specialties.length > 0 && (
                <div className="mt-5 flex w-full flex-col items-center justify-center gap-1.5 border-y border-slate-200 py-3 text-xs font-semibold text-[#0B1930] sm:flex-row sm:flex-wrap sm:gap-x-4 sm:gap-y-2 sm:py-3.5 sm:text-sm lg:justify-start">
                  {specialties.map((item, idx) => (
                    <Fragment key={`${item}-${idx}`}>
                      {idx > 0 && (
                        <span className="hidden text-slate-300 sm:inline" aria-hidden="true">
                          /
                        </span>
                      )}
                      <span>{item}</span>
                    </Fragment>
                  ))}
                </div>
              )}

              {/* Responsive Touch-Friendly Action Buttons */}
              <div className="mt-5 flex w-full flex-col items-center justify-center gap-2.5 sm:mt-6 sm:w-auto sm:flex-row sm:flex-wrap sm:gap-3 lg:justify-start">
                <Link
                  to="/contact"
                  className="industrial-btn-navy-3d inline-flex min-h-[46px] sm:min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-sm bg-[#0B1930] px-6 py-2.5 text-[15px] sm:text-sm font-semibold text-white whitespace-nowrap hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                >
                  <span>{profile.heroPrimaryCtaLabel || 'Start an Industrial Project'}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <button
                  type="button"
                  onClick={openChatDrawer}
                  className="industrial-btn-3d inline-flex min-h-[46px] sm:min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-sm bg-[#2563EB] px-6 py-2.5 text-[15px] sm:text-sm font-semibold text-white whitespace-nowrap hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1930]"
                >
                  <MessageSquare className="h-4 w-4" />
                  <span>{profile.heroChatCtaLabel || 'Chat & Discuss'}</span>
                </button>

                {hasRealCv && (
                  <a
                    href={safeCvUrl}
                    download
                    className="inline-flex min-h-[46px] sm:min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-sm border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#0B1930] whitespace-nowrap transition-colors duration-150 hover:border-[#0B1930] hover:bg-[#F1F5F9]"
                  >
                    <Download className="h-4 w-4" />
                    <span>{profile.cvLabel}</span>
                  </a>
                )}
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-xs font-medium text-slate-500 sm:mt-5 lg:justify-start">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#2563EB]" />
                  <span>{profile.location} · GCC &amp; Global Remote</span>
                </span>
                <span aria-hidden="true" className="hidden sm:inline text-slate-300">
                  ·
                </span>
                <span>{profile.leadershipRole}</span>
              </div>
            </div>

            {/* Right Column: Automated Animated Portfolio Slideshow */}
            <div className="lg:col-span-5">
              <HeroPortfolioSlideshow />
            </div>
          </div>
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
                <div key={item.label} className="industrial-stat-3d bg-white p-5 sm:p-6">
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
            <div className="industrial-frame-3d flex flex-col justify-between rounded-sm border border-slate-800 bg-[#0B1930] p-6 text-white sm:p-8 lg:col-span-5">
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
                  to="/contact?service=Business%20Consulting"
                  className="inline-flex min-h-[48px] sm:min-h-[44px] w-full sm:w-auto items-center justify-center rounded-sm border border-slate-600 px-6 py-3 sm:py-2.5 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-slate-900"
                >
                  {home.visionSecondaryLabel}
                </Link>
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
            <div className="industrial-card-3d flex flex-col justify-between gap-6 rounded-sm border border-slate-200 bg-[#F1F5F9] p-6 sm:p-10 lg:flex-row lg:items-center">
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
                <a
                  href={safeLinkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] sm:min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-sm border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#0B1930] whitespace-nowrap transition-colors hover:border-[#0B1930]"
                >
                  <span>{home.ctaLinkedinLabel}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>
    </div>
  );
}
