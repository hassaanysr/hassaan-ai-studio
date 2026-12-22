import { useEffect, useState } from 'react';
import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Layers,
  Pause,
  Play,
} from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';
import { resolveAssetUrl, sanitizeSafeUrl } from '../lib/mediaUtils';

export function HeroPortfolioSlideshow({ industrial = false }: { industrial?: boolean }) {
  const {
    content: { profile, projects },
  } = useSiteContent();

  const portfolioSlides =
    profile.heroSlides && profile.heroSlides.length > 0
      ? profile.heroSlides
      : [
          {
            id: 'default-slide',
            title: profile.name,
            subtitle: profile.heroDescription,
            category: profile.title,
            image: '',
            link: '/projects',
          },
        ];

  const industrialSlides = portfolioSlides.filter(slide => {
    const text = [slide.title, slide.category, slide.subtitle].join(' ');
    return /machinery|industrial|manufactur|oem|exhibition|catalogue|catalog|textile/i.test(text) &&
      !/QS Minds|consulting venture|recruitment|education/i.test(slide.title);
  });
  const slides = industrial ? (industrialSlides.length ? industrialSlides : projects.filter(project => /industrial marketing|exhibitions|product catalogues/i.test(project.category)).map(project => ({id:project.slug,title:project.title,subtitle:project.shortDescription,category:project.category,image:project.thumbnail,link:'/projects/'+project.slug}))) : portfolioSlides;
  const intervalMs = Math.max(
    2500,
    Math.min(12000, profile.heroSlideshowIntervalMs || 4500)
  );

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(() => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [failedSlides, setFailedSlides] = useState<Record<string, boolean>>({});

  const safeActiveIndex = activeIndex % Math.max(1, slides.length);
  const activeSlide = slides[safeActiveIndex];

  useEffect(() => {
    if (isPaused || slides.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [intervalMs, isPaused, slides.length]);

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % slides.length);
  };

  if (!activeSlide) return null;
  const targetLink = sanitizeSafeUrl(activeSlide.link === '/qs-minds' && projects.some(p=>p.slug==='qs-minds-business-consulting') ? '/projects/qs-minds-business-consulting' : activeSlide.link) || '/projects';

  return (
    <div className="industrial-frame-3d flex h-full flex-col justify-between overflow-hidden rounded-sm border border-slate-200 bg-[#0B1930]">
      {/* Portfolio Showcase Top Bar */}
      <div className="flex items-center justify-between gap-3 border-b border-slate-800 bg-[#081326] px-4 py-3 sm:px-5">
        <div className="flex min-w-0 items-center gap-2.5">
          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-sm border border-slate-700 bg-slate-900">
            <Layers className="h-3.5 w-3.5 text-[#38BDF8]" />
          </div>
          <div className="min-w-0">
            <p className="truncate font-display text-xs font-bold tracking-wide text-white">
              {industrial ? 'Industrial marketing experience' : 'Featured portfolio'}
            </p>
            <p className="truncate text-[11px] font-medium text-[#60A5FA]">
              {slides.length} portfolio highlights
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            onClick={() => setIsPaused((prev) => !prev)}
            aria-label={isPaused ? 'Resume portfolio slideshow' : 'Pause portfolio slideshow'}
            className="flex h-11 w-11 items-center justify-center rounded-sm border border-slate-700 bg-slate-900/70 text-slate-300 transition-colors hover:border-[#38BDF8] hover:text-white"
          >
            {isPaused ? (
              <Play className="h-3.5 w-3.5" />
            ) : (
              <Pause className="h-3.5 w-3.5" />
            )}
          </button>
          <button
            type="button"
            onClick={() => { setIsPaused(true); goPrev(); }}
            aria-label="Previous portfolio slide"
            className="flex h-11 w-11 items-center justify-center rounded-sm border border-slate-700 bg-slate-900/70 text-slate-300 transition-colors hover:border-[#38BDF8] hover:text-white"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => { setIsPaused(true); goNext(); }}
            aria-label="Next portfolio slide"
            className="flex h-11 w-11 items-center justify-center rounded-sm border border-slate-700 bg-slate-900/70 text-slate-300 transition-colors hover:border-[#38BDF8] hover:text-white"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Animated Portfolio Stage */}
      <div className="relative min-h-[250px] flex-1 overflow-hidden bg-[#060E1B] sm:min-h-[280px]">
        {slides.map((slide, idx) => {
          const isActive = idx === safeActiveIndex;
          if (!isActive) return null;
          const imgSrc = resolveAssetUrl(slide.image);
          const showImg = Boolean(imgSrc) && !failedSlides[slide.id];

          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-all duration-700 ease-out ${
                isActive
                  ? 'z-10 translate-x-0 opacity-100 scale-100'
                  : 'pointer-events-none z-0 translate-x-4 opacity-0 scale-[0.98]'
              }`}
            >
              {showImg ? (
                <img
                  key={`${slide.id}-${isActive ? 'active' : 'idle'}`}
                  src={imgSrc}
                  alt={slide.title}
                  onError={() =>
                    setFailedSlides((prev) => ({ ...prev, [slide.id]: true }))
                  }
                  referrerPolicy="no-referrer"
                  className={`h-full w-full object-cover ${
                    isActive && !isPaused ? 'hero-slide-active-img' : ''
                  }`}
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-[#0B1930] p-6 text-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-sm border border-slate-700 bg-slate-900/90">
                    <Layers className="h-5 w-5 text-[#38BDF8]" />
                  </div>
                  <p className="mt-3 font-display text-base font-bold text-white">
                    {slide.title}
                  </p>
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050C18]/95 via-[#050C18]/40 to-transparent"
              />
            </div>
          );
        })}

        {/* Slide Caption Overlay */}
        <div className="relative z-20 flex h-full min-h-[250px] flex-col justify-end p-5 text-white sm:min-h-[280px] sm:p-6">
          <div className="flex items-end justify-between gap-4">
            <div className="min-w-0">
              <p className="text-[11px] font-semibold text-[#60A5FA]">
                {activeSlide.category} · 0{safeActiveIndex + 1} / 0{slides.length}
              </p>
              <h2 className="mt-1 line-clamp-2 font-display text-lg font-bold text-white sm:text-xl">
                {activeSlide.title}
              </h2>
              <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-300">
                {activeSlide.subtitle}
              </p>
            </div>

            {targetLink.startsWith('/') ? (
              <Link
                to={targetLink}
                aria-label={`Open ${activeSlide.title}`}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-slate-600 bg-[#050C18]/80 text-white transition-colors hover:border-[#38BDF8] hover:bg-[#2563EB]"
              >
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            ) : (
              <a
                href={targetLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${activeSlide.title}`}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-slate-600 bg-[#050C18]/80 text-white transition-colors hover:border-[#38BDF8] hover:bg-[#2563EB]"
              >
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Progress Bar & Dot Selectors */}
      <div className="bg-[#081326] px-4 py-2.5 sm:px-5">
        <div className="h-0.5 w-full overflow-hidden bg-slate-800">
          {!isPaused && slides.length > 1 && (
            <div
              key={`${safeActiveIndex}-${intervalMs}`}
              style={{ '--slide-duration': `${intervalMs}ms` } as CSSProperties}
              className="hero-slide-progress h-full w-full bg-[#38BDF8]"
            />
          )}
        </div>
        {slides.length > 1 && (
          <div className="mt-2.5 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5" role="tablist" aria-label="Portfolio showcase slides">
              {slides.map((slide, idx) => {
                const active = idx === safeActiveIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-label={`Show slide ${idx + 1}: ${slide.title}`}
                    onClick={() => { setIsPaused(true); setActiveIndex(idx); }}
                    className={`h-8 rounded-xs transition-all duration-200 ${
                      active
                        ? 'w-8 border-b-4 border-[#38BDF8] bg-slate-900'
                        : 'w-8 border-b-4 border-slate-600 bg-slate-900 hover:border-slate-400'
                    }`}
                  />
                );
              })}
            </div>
            <span className="text-[11px] font-medium text-slate-400">
              {safeActiveIndex + 1} / {slides.length}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

