import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  Compass,
  Factory,
  Globe,
  GraduationCap,
  Presentation,
} from 'lucide-react';
import type { ServiceItem } from '../types/content';

interface ServiceCardProps {
  service: ServiceItem;
  compact?: boolean;
}

function getServiceIcon(id: string) {
  switch (id) {
    case 'industrial-marketing':
      return <Factory className="h-5 w-5 text-[#2563EB]" />;
    case 'corporate-branding':
      return <Building2 className="h-5 w-5 text-[#2563EB]" />;
    case 'exhibition-marketing':
      return <Presentation className="h-5 w-5 text-[#2563EB]" />;
    case 'digital-marketing':
      return <Globe className="h-5 w-5 text-[#2563EB]" />;
    case 'business-consulting':
      return <Compass className="h-5 w-5 text-[#2563EB]" />;
    case 'education-recruitment-marketing':
      return <GraduationCap className="h-5 w-5 text-[#2563EB]" />;
    default:
      return <Factory className="h-5 w-5 text-[#2563EB]" />;
  }
}

export function ServiceCard({ service, compact = false }: ServiceCardProps) {
  const inquiryHref = `/contact?service=${encodeURIComponent(service.title)}`;
  const visibleCapabilities = compact
    ? service.capabilities.slice(0, 2)
    : service.capabilities;

  return (
    <article className="industrial-card-3d flex flex-col border border-slate-200 bg-white p-6 sm:p-7">
      <div className="flex items-center justify-between">
        <div className="industrial-icon-3d flex h-10 w-10 items-center justify-center rounded-sm border border-slate-200 bg-[#F1F5F9]">
          {getServiceIcon(service.id)}
        </div>
        <span className="font-display text-sm font-semibold tabular-nums text-slate-400">
          {service.number}
        </span>
      </div>

      <h3 className="mt-4 font-display text-lg font-bold text-[#0B1930] sm:text-xl">
        {service.title}
      </h3>

      <p className="mt-2 text-sm leading-relaxed text-[#334155]">
        {service.shortDescription}
      </p>

      <ul className="mt-4 flex-1 space-y-1.5 border-t border-slate-100 pt-4 text-xs sm:text-sm text-[#334155]">
        {visibleCapabilities.map((capability) => (
          <li key={capability} className="flex items-start gap-2.5">
            <span
              aria-hidden="true"
              className="mt-2 h-1 w-1 shrink-0 bg-[#2563EB]"
            />
            <span>{capability}</span>
          </li>
        ))}
      </ul>

      <div className="mt-5 pt-1">
        <Link
          to={inquiryHref}
          className="inline-flex min-h-[44px] sm:min-h-[36px] items-center gap-2 text-sm font-semibold text-[#2563EB] transition-colors hover:text-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-[#2563EB]"
        >
          <span>Inquire About Scope</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}
