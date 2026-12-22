import { useEffect, useState } from 'react';
import {
  Award,
  Briefcase,
  Building2,
  Cpu,
  Factory,
  Globe,
  GraduationCap,
  ShieldCheck,
} from 'lucide-react';
import type { TimelineEntry, TimelineIconKey } from '../types/content';
import { resolveAssetUrl } from '../lib/mediaUtils';

interface TimelineIconBadgeProps {
  entry: TimelineEntry;
}

export function detectTimelineIcon(entry: TimelineEntry): Exclude<TimelineIconKey, 'auto'> {
  if (entry.icon && entry.icon !== 'auto') {
    return entry.icon;
  }
  const haystack = `${entry.period} ${entry.role} ${entry.organisation}`.toLowerCase();
  if (
    haystack.includes('academic') ||
    haystack.includes('university') ||
    haystack.includes('itu') ||
    haystack.includes('bs ') ||
    haystack.includes('degree') ||
    haystack.includes('education')
  ) {
    return 'graduation';
  }
  if (
    haystack.includes('certif') ||
    haystack.includes('google') ||
    haystack.includes('meta') ||
    haystack.includes('microsoft') ||
    haystack.includes('learning') ||
    haystack.includes('award')
  ) {
    return 'award';
  }
  if (
    haystack.includes('machinery') ||
    haystack.includes('industrial') ||
    haystack.includes('dg tech') ||
    haystack.includes('oem') ||
    haystack.includes('manufactur')
  ) {
    return 'factory';
  }
  if (
    haystack.includes('qhse') ||
    haystack.includes('hse') ||
    haystack.includes('safety') ||
    haystack.includes('iicc')
  ) {
    return 'shield';
  }
  if (
    haystack.includes('qs minds') ||
    haystack.includes('ceo') ||
    haystack.includes('founder') ||
    haystack.includes('established')
  ) {
    return 'building';
  }
  if (
    haystack.includes('ai ') ||
    haystack.includes('technology') ||
    haystack.includes('software')
  ) {
    return 'cpu';
  }
  if (haystack.includes('global') || haystack.includes('gulf') || haystack.includes('export')) {
    return 'globe';
  }
  return 'briefcase';
}

export function TimelineIconBadge({ entry }: TimelineIconBadgeProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const logoSrc = resolveAssetUrl(entry.logoImage);
  useEffect(() => {
    setImgFailed(false);
  }, [logoSrc]);
  const showLogo = Boolean(logoSrc) && !imgFailed;
  const resolvedIcon = detectTimelineIcon(entry);

  const renderIcon = () => {
    const className = 'h-5 w-5 text-[#2563EB] sm:h-6 sm:w-6';
    switch (resolvedIcon) {
      case 'graduation':
        return <GraduationCap className={className} strokeWidth={1.75} />;
      case 'award':
        return <Award className={className} strokeWidth={1.75} />;
      case 'factory':
        return <Factory className={className} strokeWidth={1.75} />;
      case 'shield':
        return <ShieldCheck className={className} strokeWidth={1.75} />;
      case 'building':
        return <Building2 className={className} strokeWidth={1.75} />;
      case 'cpu':
        return <Cpu className={className} strokeWidth={1.75} />;
      case 'globe':
        return <Globe className={className} strokeWidth={1.75} />;
      default:
        return <Briefcase className={className} strokeWidth={1.75} />;
    }
  };

  if (showLogo) {
    return (
      <div className="logo-plate-light relative z-10 flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-sm border border-slate-200 bg-white p-1.5 shadow-sm sm:h-14 sm:w-14">
        <img
          src={logoSrc}
          alt={`${entry.organisation} logo`}
          onError={() => setImgFailed(true)}
          referrerPolicy="no-referrer"
          className="h-full w-full object-contain"
        />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="industrial-icon-3d relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-sm border border-slate-200 bg-white sm:h-14 sm:w-14"
    >
      {renderIcon()}
    </div>
  );
}
