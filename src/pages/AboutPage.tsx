import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, Briefcase, GraduationCap, User } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';
import { usePageMeta } from '../hooks/usePageMeta';
import { resolveAssetUrl } from '../lib/mediaUtils';
import { RevealOnScroll } from '../components/RevealOnScroll';
import { TimelineIconBadge } from '../components/TimelineIconBadge';

export function AboutPage() {
  const {
    content: { profile, partners, siteConfig },
  } = useSiteContent();
  const [portraitFailed, setPortraitFailed] = useState(false);

  const sections = siteConfig.sections!;
  const about = sections.about;
  const seo = sections.seo;

  usePageMeta({
    title: seo.aboutTitle,
    description: seo.aboutDescription,
    keywords: 'Hassaan Yasir, Industrial Marketing Consultant, ITU Lahore, QS Minds CEO',
  });

  const founderMind = partners.qsMinds.visionaryMinds?.find(
    (m) => m.id === 'mind-hassaan'
  );
  const rawPortrait =
    profile.portraitImage?.trim() ||
    partners.qsMinds.founderImage?.trim() ||
    founderMind?.portraitImage?.trim() ||
    '';
  const resolvedPortrait = resolveAssetUrl(rawPortrait);
  useEffect(() => {
    setPortraitFailed(false);
  }, [resolvedPortrait]);
  const hasPortrait = Boolean(resolvedPortrait) && !portraitFailed;

  return (
    <div>
      {/* AI Studio Industrial Header */}
      <section className="studio-cad-surface border-b border-slate-200 bg-[#F1F5F9] py-12 lg:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-wide text-[#2563EB]">
            {about.eyebrow} · {siteConfig.siteName}
          </p>
          <h1 className="mt-2 max-w-3xl font-display text-3xl font-bold tracking-tight text-[#0B1930] [text-wrap:balance] sm:text-4xl lg:text-5xl">
            {about.headline}
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#334155]">
            {profile.secondaryTagline}
          </p>
        </div>
      </section>

      {/* Executive Portrait Frame & Core Profile */}
      <section className="border-b border-slate-200 bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <RevealOnScroll className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Biography & Executive Snapshot */}
            <div className="space-y-6 lg:col-span-7">
              <div className="space-y-4">
                <h2 className="font-display text-2xl font-bold text-[#0B1930] sm:text-3xl">
                  {about.valueHeading}
                </h2>
                {profile.aboutSummary.map((paragraph, index) => (
                  <p
                    key={index}
                    className="max-w-[65ch] text-base leading-[1.7] text-[#334155]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              {/* At a Glance Specification Grid */}
              <div className="industrial-card-3d rounded-sm border border-slate-200 bg-[#F8FAFC] p-6 sm:p-7">
                <h3 className="font-display text-base font-bold text-[#0B1930]">
                  At a Glance
                </h3>
                <dl className="mt-4 grid grid-cols-1 gap-x-6 gap-y-4 border-t border-slate-200 pt-4 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-xs font-semibold text-slate-500">
                      Name &amp; Practice
                    </dt>
                    <dd className="mt-1 font-medium text-[#0B1930]">
                      {profile.name} · {profile.title}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-slate-500">
                      Leadership
                    </dt>
                    <dd className="mt-1 font-medium text-[#0B1930]">
                      {profile.leadershipRole}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-slate-500">
                      Education
                    </dt>
                    <dd className="mt-1 font-medium text-[#0B1930]">
                      {profile.education}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-slate-500">
                      Availability
                    </dt>
                    <dd className="mt-1 text-[#334155]">
                      {profile.location} · Freelance &amp; International Remote
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="pt-1">
                <Link
                  to="/contact"
                  className="industrial-btn-3d inline-flex min-h-[48px] sm:min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-sm bg-[#2563EB] px-6 py-3 sm:py-2.5 text-sm font-semibold text-white hover:bg-[#1D4ED8]"
                >
                  <span>{about.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Right Column: AI Studio Portrait Frame */}
            <aside className="mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-none">
              <div className="studio-portrait-frame relative overflow-hidden rounded-sm border border-slate-200 bg-[#0B1930]">
                {/* Architectural Corner Registration Marks */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3 top-3 z-20 h-4 w-4 border-l border-t border-[#38BDF8]/80"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3 top-3 z-20 h-4 w-4 border-r border-t border-[#38BDF8]/80"
                />

                {/* Portrait Viewport */}
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-gradient-to-br from-[#0F2445] via-[#0B1930] to-[#060E1B]">
                  {hasPortrait ? (
                    <img
                      src={resolvedPortrait}
                      alt={profile.portraitAlt}
                      onError={() => setPortraitFailed(true)}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-[center_18%]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center text-slate-300">
                      <User className="h-20 w-20 text-[#60A5FA]" strokeWidth={1.3} />
                      <span className="mt-3 font-display text-xl font-bold tracking-[0.2em] text-slate-300">
                        HY
                      </span>
                    </div>
                  )}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#050C18]/90 via-[#050C18]/35 to-transparent"
                  />
                </div>

                {/* Executive Nameplate Bar */}
                <div className="relative z-10 flex items-center justify-between gap-4 border-t border-slate-800 bg-[#071121] px-5 py-4 text-white">
                  <div className="min-w-0">
                    <p className="truncate font-display text-base font-bold text-white sm:text-lg">
                      {profile.name}
                    </p>
                    <p className="mt-0.5 truncate text-xs font-medium text-[#60A5FA]">
                      {profile.title}
                    </p>
                  </div>
                  <span className="shrink-0 font-display text-[11px] font-semibold tracking-wider text-slate-400">
                    AI Studio
                  </span>
                </div>
              </div>
            </aside>
          </RevealOnScroll>
        </div>
      </section>

      {/* Professional & Academic Timeline with Icon Logos */}
      <section className="studio-cad-surface border-b border-slate-200 bg-[#F8FAFC] py-12 lg:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <div className="border-b border-slate-200 pb-5">
              <p className="text-xs font-semibold text-[#2563EB]">
                {about.timelineEyebrow}
              </p>
              <h2 className="mt-1.5 font-display text-2xl font-bold text-[#0B1930] sm:text-3xl">
                {about.timelineHeading}
              </h2>
            </div>

            <div className="relative mt-8 space-y-5">
              {/* Architectural Vertical Spine (tablet/desktop) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-6 left-7 top-6 hidden w-px bg-slate-300 sm:block"
              />

              {profile.timeline.map((entry, idx) => (
                <article
                  key={`${entry.organisation}-${idx}`}
                  className="industrial-card-3d relative grid grid-cols-1 gap-4 rounded-sm border border-slate-200 bg-white p-5 sm:flex sm:items-start sm:gap-6 sm:p-7"
                >
                  {/* Icon / Custom Organization Logo Slot */}
                  <div className="flex items-center gap-3.5 sm:block">
                    <TimelineIconBadge entry={entry} />
                    <div className="min-w-0 sm:hidden">
                      <p className="font-display text-xs font-semibold text-[#2563EB]">
                        {entry.period}
                      </p>
                      <p className="truncate text-xs font-medium text-slate-600">
                        {entry.organisation}
                      </p>
                    </div>
                  </div>

                  {/* Content Body */}
                  <div className="min-w-0 flex-1">
                    <div className="hidden flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:flex">
                      <span className="font-display font-semibold text-[#2563EB]">
                        {entry.period}
                      </span>
                      <span aria-hidden="true" className="text-slate-300">
                        ·
                      </span>
                      <span className="font-medium text-slate-600">
                        {entry.organisation}
                      </span>
                    </div>

                    <div className="mt-1 flex items-baseline justify-between gap-4">
                      <h3 className="font-display text-lg font-bold text-[#0B1930] sm:text-xl">
                        {entry.role}
                      </h3>
                      <span className="hidden shrink-0 font-display text-xs font-semibold tabular-nums text-slate-400 sm:inline">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>

                    <p className="mt-2 max-w-[70ch] text-sm leading-relaxed text-[#334155]">
                      {entry.description}
                    </p>

                    {entry.highlights && entry.highlights.length > 0 && (
                      <ul className="mt-4 grid grid-cols-1 gap-2 border-t border-slate-100 pt-3.5 text-xs leading-relaxed text-[#334155] sm:text-[13px]">
                        {entry.highlights.map((highlight, hIdx) => (
                          <li key={hIdx} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1 w-1 shrink-0 bg-[#2563EB]"
                            />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* Quick Navigation Pillars */}
      <section className="bg-white py-12">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <RevealOnScroll className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <Link
              to="/projects"
              className="industrial-card-3d group flex flex-col justify-between rounded-sm border border-slate-200 bg-white p-6"
            >
              <div>
                <div className="industrial-icon-3d flex h-10 w-10 items-center justify-center rounded-sm border border-slate-200">
                  <Briefcase className="h-5 w-5 text-[#2563EB]" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-[#0B1930]">
                  Project Portfolio
                </h3>
                <p className="mt-1.5 text-sm text-[#334155]">
                  Machinery campaigns, trade shows, and corporate branding case studies.
                </p>
              </div>
              <span className="mt-5 inline-flex min-h-[44px] sm:min-h-[36px] items-center gap-2 text-sm font-semibold text-[#2563EB]">
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>

            <Link
              to="/credentials"
              className="industrial-card-3d group flex flex-col justify-between rounded-sm border border-slate-200 bg-white p-6"
            >
              <div>
                <div className="industrial-icon-3d flex h-10 w-10 items-center justify-center rounded-sm border border-slate-200">
                  <GraduationCap className="h-5 w-5 text-[#2563EB]" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-[#0B1930]">
                  Credentials
                </h3>
                <p className="mt-1.5 text-sm text-[#334155]">
                  ITU Lahore degree, Google/Meta/Microsoft learning, and awards.
                </p>
              </div>
              <span className="mt-5 inline-flex min-h-[44px] sm:min-h-[36px] items-center gap-2 text-sm font-semibold text-[#2563EB]">
                <span>View Credentials</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>

            <Link
              to="/services"
              className="industrial-card-3d group flex flex-col justify-between rounded-sm border border-slate-200 bg-white p-6"
            >
              <div>
                <div className="industrial-icon-3d flex h-10 w-10 items-center justify-center rounded-sm border border-slate-200">
                  <Award className="h-5 w-5 text-[#2563EB]" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-[#0B1930]">
                  Services
                </h3>
                <p className="mt-1.5 text-sm text-[#334155]">
                  B2B industrial marketing and consulting tailored for growth.
                </p>
              </div>
              <span className="mt-5 inline-flex min-h-[44px] sm:min-h-[36px] items-center gap-2 text-sm font-semibold text-[#2563EB]">
                <span>Explore Services</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          </RevealOnScroll>
        </div>
      </section>
    </div>
  );
}
