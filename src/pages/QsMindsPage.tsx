import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Layers,
  Linkedin,
  Pause,
  Play,
  User,
} from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';
import { usePageMeta } from '../hooks/usePageMeta';
import { sanitizeSafeUrl } from '../lib/mediaUtils';
import { BrandLogoSlideshow } from '../components/BrandLogoSlideshow';
import { RevealOnScroll } from '../components/RevealOnScroll';

const DEFAULT_QS_HERO_VIDEO = '/assets/qs-minds-header-bg.mp4';
const QS_HERO_POSTER = '/assets/images/qs-minds-hero-poster.jpg';

export function QsMindsPage() {
  const {
    content: {
      profile,
      siteConfig,
      partners: { qsMinds, businessPartnerNetwork },
    },
  } = useSiteContent();
  const [failedPortraits, setFailedPortraits] = useState<
    Record<string, boolean>
  >({});
  const [heroVideoPaused, setHeroVideoPaused] = useState(false);
  const heroVideoRef = useRef<HTMLVideoElement | null>(null);

  const heroVideoSrc =
    sanitizeSafeUrl(qsMinds.heroVideoUrl?.trim()) || DEFAULT_QS_HERO_VIDEO;

  const toggleHeroVideo = () => {
    const el = heroVideoRef.current;
    if (!el) return;
    if (el.paused) {
      void el.play();
      setHeroVideoPaused(false);
    } else {
      el.pause();
      setHeroVideoPaused(true);
    }
  };

  const visionaryMinds = qsMinds.visionaryMinds || [];
  const founderMind = visionaryMinds.find((m) => m.id === 'mind-hassaan');
  const resolvedFounderPortrait =
    qsMinds.founderImage?.trim() ||
    founderMind?.portraitImage?.trim() ||
    profile.portraitImage?.trim() ||
    '';
  const hasFounderPhoto =
    Boolean(resolvedFounderPortrait) && !failedPortraits['founder-intro'];
  const seo = siteConfig.sections!.seo;

  usePageMeta({
    title: seo.qsMindsTitle,
    description: seo.qsMindsDescription,
    keywords: 'QS Minds, Business Consulting Network, Industrial Marketing Consulting, HSE Career Development, IT Advisory',
  });

  return (
    <div>
      {/* Corporate Hero Banner with 3D Digital Technology Video */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-[#050C18] py-14 text-white lg:py-20">
        {/* Background Video */}
        <video
          ref={heroVideoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={QS_HERO_POSTER}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-55"
        >
          <source src={heroVideoSrc} type="video/mp4" />
        </video>

        {/* Deep Navy Architectural Overlay for Contrast */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#050C18]/95 via-[#060E1B]/82 to-[#060E1B]/55"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#050C18] to-transparent"
        />

        <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="logo-plate-light mb-5 inline-flex items-center rounded-sm border border-slate-200 bg-white px-4 py-2 shadow-md">
            <img
              src="/assets/aistudio/Picture1_b0f49edf.png"
              alt="QS Minds Logo"
              className="h-7 w-auto object-contain sm:h-8"
            />
          </div>
          <p className="text-xs font-semibold text-[#60A5FA]">
            QS Minds · Established {qsMinds.established}
          </p>
          <h1 className="mt-2.5 max-w-3xl font-display text-3xl font-bold tracking-tight text-white [text-wrap:balance] sm:text-4xl lg:text-5xl">
            {qsMinds.heading}
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-200">
            {qsMinds.summary}
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Link
                to="/contact?service=Business%20Consulting"
                className="industrial-btn-3d inline-flex min-h-[50px] sm:min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-sm bg-[#2563EB] px-6 py-3 sm:py-2.5 text-[15px] sm:text-sm font-semibold text-white hover:bg-[#1D4ED8]"
              >
                <span>Initiate Corporate Collaboration</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/projects/qs-minds-business-consulting"
                className="inline-flex min-h-[50px] sm:min-h-[44px] w-full sm:w-auto items-center justify-center rounded-sm border border-slate-500 bg-[#050C18]/60 px-6 py-3 sm:py-2.5 text-[15px] sm:text-sm font-semibold text-white backdrop-blur-xs transition-colors hover:border-white hover:bg-slate-900"
              >
                View Venture Case Study
              </Link>
            </div>

            <button
              type="button"
              onClick={toggleHeroVideo}
              aria-label={
                heroVideoPaused
                  ? 'Play header background video'
                  : 'Pause header background video'
              }
              className="inline-flex min-h-[44px] sm:min-h-[38px] w-full sm:w-auto items-center justify-center gap-1.5 rounded-sm border border-slate-700 bg-[#050C18]/75 px-3.5 py-2 text-xs font-semibold text-slate-200 backdrop-blur-xs transition-colors hover:border-[#38BDF8] hover:text-white"
            >
              {heroVideoPaused ? (
                <>
                  <Play className="h-3 w-3 text-[#38BDF8]" />
                  <span>Play Ambient Video</span>
                </>
              ) : (
                <>
                  <Pause className="h-3 w-3 text-[#38BDF8]" />
                  <span>Pause Video</span>
                </>
              )}
            </button>
          </div>
        </div>
      </section>

      {/* Founder Introduction & Business Vision */}
      <section className="border-b border-slate-200 bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <RevealOnScroll className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="industrial-card-3d rounded-sm border border-slate-200 bg-[#F1F5F9] p-6 sm:p-8 lg:col-span-5">
              <div className="flex items-center gap-4">
                <div className="relative flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-[#2563EB] bg-[#0B1930] shadow-md">
                  {hasFounderPhoto ? (
                    <img
                      src={resolvedFounderPortrait}
                      alt={`${qsMinds.founder} — ${qsMinds.founderTitle}, QS Minds`}
                      onError={() =>
                        setFailedPortraits((prev) => ({
                          ...prev,
                          'founder-intro': true,
                        }))
                      }
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-top"
                    />
                  ) : (
                    <div className="flex flex-col items-center justify-center text-slate-300">
                      <User className="h-7 w-7 text-[#60A5FA]" strokeWidth={1.6} />
                      <span className="mt-0.5 font-display text-[10px] font-bold tracking-wider text-slate-300">
                        HY
                      </span>
                    </div>
                  )}
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#2563EB]">
                    Founder Introduction
                  </p>
                  <h2 className="mt-1 font-display text-2xl font-bold text-[#0B1930]">
                    {qsMinds.founder}
                  </h2>
                  <p className="mt-0.5 text-sm font-medium text-slate-600">
                    {qsMinds.founderTitle} · QS Minds
                  </p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[#334155]">
                ITU Lahore Management &amp; Technology graduate leading QS Minds since {qsMinds.established} to deliver unified B2B strategy and execution.
              </p>
              <div className="mt-5 border-t border-slate-200 pt-4">
                <Link
                  to="/about"
                  className="inline-flex min-h-[44px] sm:min-h-[36px] items-center gap-2 text-sm font-semibold text-[#0B1930] hover:text-[#2563EB]"
                >
                  <span>Read Founder Profile</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="flex flex-col justify-center lg:col-span-7 lg:pl-6">
              <p className="text-xs font-semibold text-[#2563EB]">
                Business Vision
              </p>
              <h2 className="mt-1.5 font-display text-2xl font-bold text-[#0B1930] sm:text-3xl">
                Unified Strategy &amp; Technical Execution
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#334155]">
                {qsMinds.vision}
              </p>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* Visionary Minds Behind QS Minds */}
      <section className="border-b border-slate-200 bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
          <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold text-[#2563EB]">
                Leadership &amp; Core Strategists
              </p>
              <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#0B1930] sm:text-3xl">
                Visionary Minds Behind QS Minds
              </h2>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-slate-500">
              Multidisciplinary leadership combining industrial marketing, commercial strategy, technology systems, and international safety career development.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {visionaryMinds.map((member) => {
              const isFounderEntry = member.id === 'mind-hassaan';
              const resolvedPortrait =
                member.portraitImage?.trim() ||
                (isFounderEntry ? profile.portraitImage?.trim() : '') ||
                '';
              const hasPhoto =
                Boolean(resolvedPortrait) && !failedPortraits[member.id];
              const resolvedLinkedin = sanitizeSafeUrl(
                member.linkedinUrl?.trim() ||
                  (isFounderEntry ? siteConfig.contact.linkedinUrl : '')
              );
              const badgeInitials =
                member.initials?.trim() ||
                member.name
                  .split(/\s+/)
                  .slice(0, 2)
                  .map((part) => part[0]?.toUpperCase() || '')
                  .join('') ||
                'QS';

              return (
                <article key={member.id} className="flex flex-col">
                  {/* Executive Portrait Frame matching Landing Page Hero */}
                  <div className="industrial-frame-3d relative flex aspect-[4/5] w-full flex-col justify-between overflow-hidden border border-slate-300 bg-[#0B1930]">
                    {hasPhoto ? (
                      <img
                        src={resolvedPortrait}
                        alt={`${member.name} — ${member.role}`}
                        onError={() =>
                          setFailedPortraits((prev) => ({
                            ...prev,
                            [member.id]: true,
                          }))
                        }
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover object-top"
                      />
                    ) : (
                      <>
                        <svg
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 h-full w-full opacity-15"
                        >
                          <defs>
                            <pattern
                              id={`visionary-grid-${member.id}`}
                              width="28"
                              height="28"
                              patternUnits="userSpaceOnUse"
                            >
                              <path
                                d="M 28 0 L 0 0 0 28"
                                fill="none"
                                stroke="#94A3B8"
                                strokeWidth="0.75"
                              />
                            </pattern>
                          </defs>
                          <rect
                            width="100%"
                            height="100%"
                            fill={`url(#visionary-grid-${member.id})`}
                          />
                        </svg>

                        <div className="relative flex items-center justify-between border-b border-slate-800 px-4 py-3">
                          <span className="font-display text-[11px] font-semibold tracking-wide text-slate-300">
                            Executive Frame
                          </span>
                          <span className="font-display text-[11px] font-semibold text-[#2563EB]">
                            {badgeInitials}
                          </span>
                        </div>

                        <div className="relative flex flex-1 flex-col items-center justify-center px-4 py-6 text-center">
                          <div className="flex h-20 w-20 items-center justify-center rounded-full border border-slate-700 bg-slate-900/90">
                            <User
                              className="h-9 w-9 text-slate-400"
                              strokeWidth={1.5}
                            />
                          </div>
                          <p className="mt-4 font-display text-base font-bold leading-snug text-white">
                            {member.name}
                          </p>
                          <p className="mt-1 text-xs text-slate-300">
                            {member.role}
                          </p>
                          <p className="mt-0.5 text-[11px] font-medium text-[#60A5FA]">
                            {member.domain}
                          </p>
                        </div>

                        <div className="relative border-t border-slate-800 bg-slate-950/60 px-4 py-2.5 text-center text-[11px] text-slate-400">
                          QS Minds Leadership
                        </div>
                      </>
                    )}
                  </div>

                  {/* Member Details & LinkedIn */}
                  <div className="mt-5 flex flex-1 flex-col">
                    <p className="text-xs font-semibold text-[#2563EB]">
                      {member.role}
                    </p>
                    <h3 className="mt-1 font-display text-lg font-bold text-[#0B1930]">
                      {member.name}
                    </h3>
                    <p className="mt-0.5 text-xs font-medium text-slate-500">
                      {member.domain}
                    </p>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-[#334155]">
                      {member.introduction}
                    </p>

                    <div className="mt-4 border-t border-slate-200 pt-3.5">
                      {resolvedLinkedin ? (
                        <a
                          href={resolvedLinkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex w-full items-center justify-between text-xs font-semibold text-[#0B1930] transition-colors hover:text-[#2563EB]"
                        >
                          <span className="inline-flex items-center gap-2">
                            <Linkedin className="h-4 w-4 text-[#2563EB]" />
                            <span>LinkedIn Profile</span>
                          </span>
                          <ArrowUpRight className="h-4 w-4" />
                        </a>
                      ) : (
                        <span className="inline-flex items-center gap-2 text-xs font-medium text-slate-400">
                          <Linkedin className="h-4 w-4" />
                          <span>LinkedIn Profile Coming Soon</span>
                        </span>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* Areas of Expertise */}
      <section className="border-b border-slate-200 bg-[#F1F5F9] py-14 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#2563EB]">
              Multidisciplinary Scope
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-bold text-[#0B1930] sm:text-3xl">
              Areas of Expertise
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {qsMinds.areasOfExpertise.map((area, index) => (
              <div
                key={area.title}
                className="industrial-card-3d border border-slate-200 bg-white p-6 sm:p-7"
              >
                <div className="flex items-center justify-between">
                  <Layers className="h-5 w-5 text-[#2563EB]" />
                  <span className="font-display text-xs font-semibold tabular-nums text-slate-400">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-[#0B1930]">
                  {area.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#334155]">
                  {area.description}
                </p>
              </div>
            ))}
          </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* Consultation & Execution Model */}
      <section className="border-b border-slate-200 bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#2563EB]">
              Operating Structure
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-bold text-[#0B1930] sm:text-3xl">
              Consultation &amp; Execution Model
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-px border border-slate-200 bg-slate-200 md:grid-cols-3">
            {qsMinds.executionModel.map((phase) => (
              <div key={phase.step} className="bg-white p-8">
                <p className="font-display text-sm font-bold tabular-nums text-[#2563EB]">
                  Phase {phase.step}
                </p>
                <h3 className="mt-3 font-display text-lg font-bold text-[#0B1930]">
                  {phase.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#334155]">
                  {phase.description}
                </p>
              </div>
            ))}
          </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* Business Partner Network & Auto-Moving Partner Logos */}
      <section className="border-b border-slate-200 bg-[#F1F5F9] py-14 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
          <BrandLogoSlideshow
            filterMode="partners"
            showTabs={false}
            eyebrow="Ecosystem & Collaborations"
            heading="QS Minds Business Partner Network"
            fadeSurface="slate"
          />

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {businessPartnerNetwork.map((partner) => (
              <div
                key={partner.id}
                className="industrial-card-3d flex flex-col justify-between border border-slate-200 bg-white p-6 sm:p-8"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-xs font-semibold text-[#2563EB]">
                      {partner.sector}
                    </span>
                    {partner.logo ? (
                      <img
                        src={partner.logo}
                        alt={`${partner.name} logo`}
                        className="h-8 w-auto max-w-[100px] object-contain"
                      />
                    ) : (
                      <Building2 className="h-4 w-4 shrink-0 text-slate-400" />
                    )}
                  </div>
                  <h3 className="mt-2 font-display text-lg font-bold text-[#0B1930]">
                    {partner.name}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#334155]">
                    {partner.relationship}
                  </p>
                </div>
              </div>
            ))}
          </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* Corporate Collaboration Inquiry */}
      <section className="bg-white py-12">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="industrial-card-3d flex flex-col items-start justify-between gap-6 rounded-sm border border-slate-200 bg-[#0B1930] p-6 text-white sm:p-10 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <h2 className="font-display text-2xl font-bold text-white">
                Partner or Consult With QS Minds
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Direct corporate engagement across industrial marketing, education, HSE, and technology delivery.
              </p>
            </div>
            <Link
              to="/contact?service=Business%20Consulting"
              className="industrial-btn-3d inline-flex min-h-[50px] sm:min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-sm bg-[#2563EB] px-6 py-3 text-[15px] sm:text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#1D4ED8]"
            >
              <span>Discuss a Collaboration</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
