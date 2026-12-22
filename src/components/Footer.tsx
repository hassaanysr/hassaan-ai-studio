import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, Globe, Mail, MessageSquare } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';
import { useWorkspaceAuth } from '../context/WorkspaceAuthContext';
import { sanitizeSafeUrl } from '../lib/mediaUtils';

const QS_MINDS_LOGO_PATH = '/assets/aistudio/Picture1_b0f49edf.png';

export function Footer() {
  const {
    content: { siteConfig, partners, profile },
  } = useSiteContent();
  const { isOwner } = useWorkspaceAuth();
  const { pathname } = useLocation();
  const isQsMindsRoute = pathname === '/qs-minds';
  const isProductRoute = pathname === '/' || pathname === '/ai-studio' || pathname.startsWith('/ai-studio/');
  const currentYear = new Date().getFullYear();

  const qsContact = partners.qsMinds.contact;
  const qsLinkedinUrl = sanitizeSafeUrl(qsContact?.linkedinUrl);
  const qsInstagramUrl = sanitizeSafeUrl(qsContact?.instagramUrl);
  const qsFacebookUrl = sanitizeSafeUrl(qsContact?.facebookUrl);
  const qsWebsiteUrl = sanitizeSafeUrl(qsContact?.websiteUrl);
  const qsWhatsappDigits = (qsContact?.whatsappNumber || '').replace(/[^0-9]/g, '');

  return (
    <footer className="border-t border-slate-200 bg-[#0B1930] text-slate-300">
      <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            {isQsMindsRoute ? (
              <>
                <Link
                  to="/qs-minds"
                  className="logo-plate-light inline-flex items-center rounded-sm border border-slate-200 bg-white px-3.5 py-2 shadow-sm"
                >
                  <img
                    src={QS_MINDS_LOGO_PATH}
                    alt="QS Minds"
                    className="h-6 w-auto object-contain"
                  />
                </Link>
                <p className="mt-4 text-sm font-medium text-slate-200">
                  {partners.qsMinds.heading}
                </p>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-300">
                  {partners.qsMinds.summary}
                </p>
              </>
            ) : (
              <>
                <Link
                  to="/"
                  className="font-display text-xl font-bold tracking-tight text-white"
                >
                  {isProductRoute ? siteConfig.sections!.aiStudio.productName : profile.name}
                </Link>
                <p className="mt-2 text-sm font-medium text-slate-200">
                  {isProductRoute ? 'by ' + profile.name : siteConfig.primaryTagline}
                </p>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-300">
                  {siteConfig.availabilityNotice}
                </p>
              </>
            )}
          </div>

          <div className="md:col-span-3">
            <h2 className="font-display text-sm font-semibold text-white">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {siteConfig.navigation.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-slate-300 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              {!isQsMindsRoute && !siteConfig.navigation.some(item => item.path === '/ai-studio') && <li><Link to="/ai-studio" className="text-slate-300 hover:text-white">{siteConfig.sections!.aiStudio.navLabel}</Link></li>}
              {!isQsMindsRoute && <li><Link to="/ai-studio/assessment" className="text-[#60A5FA] hover:text-white">{siteConfig.sections!.aiStudio.assessmentCta}</Link></li>}
              <li>
                <Link
                  to="/qs-minds"
                  className="font-semibold text-[#60A5FA] transition-colors hover:text-white"
                >
                  QS Minds
                </Link>
              </li>
              {isOwner && (
                <>
                  <li>
                    <Link
                      to="/studio"
                      className="text-[#60A5FA] transition-colors hover:text-white"
                    >
                      Content Studio
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/workspace"
                      className="text-[#60A5FA] transition-colors hover:text-white"
                    >
                      Workspace Hub
                    </Link>
                  </li>
                </>
              )}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="font-display text-sm font-semibold text-white">
              {isQsMindsRoute ? 'QS Minds Contact & Socials' : 'Direct Channels'}
            </h2>
            {isQsMindsRoute ? (
              <div className="mt-4 space-y-3 text-sm">
                {qsContact?.email && (
                  <a
                    href={`mailto:${qsContact.email}`}
                    className="flex items-center gap-2.5 text-slate-300 transition-colors hover:text-white"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#2563EB]" />
                    <span className="truncate">{qsContact.email}</span>
                  </a>
                )}
                {qsLinkedinUrl && (
                  <a
                    href={qsLinkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 text-slate-300 transition-colors hover:text-white"
                  >
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#2563EB]" />
                    <span>{qsContact?.linkedinLabel || 'QS Minds LinkedIn'}</span>
                  </a>
                )}
                {qsWhatsappDigits && (
                  <a
                    href={`https://wa.me/${qsWhatsappDigits}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 text-slate-300 transition-colors hover:text-white"
                  >
                    <MessageSquare className="h-4 w-4 shrink-0 text-[#2563EB]" />
                    <span>
                      WhatsApp: {qsContact?.whatsappDisplay || qsContact?.whatsappNumber}
                    </span>
                  </a>
                )}
                {qsInstagramUrl && (
                  <a
                    href={qsInstagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 text-slate-300 transition-colors hover:text-white"
                  >
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#2563EB]" />
                    <span>QS Minds Instagram</span>
                  </a>
                )}
                {qsFacebookUrl && (
                  <a
                    href={qsFacebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 text-slate-300 transition-colors hover:text-white"
                  >
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#2563EB]" />
                    <span>QS Minds Facebook</span>
                  </a>
                )}
                {qsWebsiteUrl && (
                  <a
                    href={qsWebsiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 text-slate-300 transition-colors hover:text-white"
                  >
                    <Globe className="h-4 w-4 shrink-0 text-[#2563EB]" />
                    <span>QS Minds Website</span>
                  </a>
                )}
              </div>
            ) : (
              <div className="mt-4 space-y-3 text-sm">
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="flex items-center gap-2.5 text-slate-300 transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#2563EB]" />
                  <span className="truncate">{siteConfig.contact.email}</span>
                </a>
                <a
                  href={sanitizeSafeUrl(siteConfig.contact.linkedinUrl) || '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-slate-300 transition-colors hover:text-white"
                >
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#2563EB]" />
                  <span>{siteConfig.contact.linkedinLabel}</span>
                </a>
                <a
                  href={`https://wa.me/${siteConfig.contact.whatsappNumber.replace(/[^0-9]/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-slate-300 transition-colors hover:text-white"
                >
                  <MessageSquare className="h-4 w-4 shrink-0 text-[#2563EB]" />
                  <span>WhatsApp: {siteConfig.contact.whatsappDisplay}</span>
                </a>
              </div>
            )}
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link
                to={
                  isQsMindsRoute
                    ? '/contact?service=Business%20Consulting'
                    : '/contact'
                }
                className="industrial-btn-3d inline-flex min-h-[48px] sm:min-h-[40px] items-center justify-center rounded-sm bg-[#2563EB] px-5 py-3 sm:px-4 sm:py-2 text-sm sm:text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
              >
                {isQsMindsRoute ? 'Consult with QS Minds' : 'Discuss a Project'}
              </Link>
              {isOwner && (
                <Link
                  to="/studio"
                  className="inline-flex min-h-[48px] sm:min-h-[40px] items-center justify-center rounded-sm border border-slate-600 px-5 py-3 sm:px-4 sm:py-2 text-sm sm:text-xs font-semibold text-white transition-colors hover:border-white"
                >
                  Open Studio
                </Link>
              )}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-slate-800 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {currentYear}{' '}
            {isQsMindsRoute
              ? `QS Minds · Founded by ${siteConfig.copyrightHolder}`
              : siteConfig.copyrightHolder}
            . All rights reserved.
          </p>
          <p>
            {isQsMindsRoute
              ? `Multidisciplinary Business Consultation & Execution Network · ${siteConfig.location}`
              : `Industrial Marketing Consultant · CEO & Founder, QS Minds · ${siteConfig.location}`}
          </p>
        </div>
      </div>
    </footer>
  );
}

