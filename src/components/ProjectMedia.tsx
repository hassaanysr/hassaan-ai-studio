import { useState } from 'react';
import { Layers, Building2, Cpu, GraduationCap, Compass } from 'lucide-react';
import { resolveAssetUrl } from '../lib/mediaUtils';

interface ProjectMediaProps {
  src?: string;
  alt: string;
  title: string;
  category: string;
  year: string;
  visualTheme?: string;
  className?: string;
  eager?: boolean;
}

export function ProjectMedia({
  src,
  alt,
  title,
  category,
  year,
  visualTheme,
  className = 'aspect-[4/3]',
  eager = false,
}: ProjectMediaProps) {
  const [hasError, setHasError] = useState(false);
  const resolvedSrc = resolveAssetUrl(src);

  if (resolvedSrc && !hasError) {
    return (
      <div className={`relative overflow-hidden bg-[#F1F5F9] ${className}`}>
        <img
          src={resolvedSrc}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </div>
    );
  }

  const getThemeIcon = () => {
    switch (visualTheme) {
      case 'education':
        return <GraduationCap className="h-6 w-6 text-[#2563EB]" />;
      case 'branding':
        return <Building2 className="h-6 w-6 text-[#2563EB]" />;
      case 'digital':
        return <Cpu className="h-6 w-6 text-[#2563EB]" />;
      case 'consulting':
        return <Compass className="h-6 w-6 text-[#2563EB]" />;
      default:
        return <Layers className="h-6 w-6 text-[#2563EB]" />;
    }
  };

  return (
    <div
      className={`relative flex flex-col justify-between overflow-hidden bg-[#0B1930] p-6 text-white ${className}`}
    >
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-15"
      >
        <defs>
          <pattern
            id={`grid-${visualTheme || 'default'}`}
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
        <rect width="100%" height="100%" fill={`url(#grid-${visualTheme || 'default'})`} />
      </svg>

      <div className="relative flex items-center justify-between">
        <div className="flex h-10 w-10 items-center justify-center rounded-sm border border-slate-700 bg-slate-900/80">
          {getThemeIcon()}
        </div>
        <span className="font-display text-xs font-semibold tabular-nums text-slate-300">
          {year}
        </span>
      </div>

      <div className="relative">
        <p className="text-xs font-medium text-slate-300">{category}</p>
        <p className="mt-1 line-clamp-2 font-display text-base font-semibold leading-snug text-white">
          {title}
        </p>
      </div>
    </div>
  );
}
