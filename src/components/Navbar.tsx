import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { ChevronRight, Cpu, Menu, MessageSquare, User, X } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';
import { ConnectChatDrawer } from './ConnectChatDrawer';

const QS_MINDS_LOGO_PATH = '/assets/aistudio/Picture1_b0f49edf.png';

export function Navbar() {
  const {
    content: { siteConfig, profile, partners },
  } = useSiteContent();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [avatarFailed, setAvatarFailed] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isQsMindsRoute = location.pathname === '/qs-minds';
  const isProductRoute = location.pathname === '/' || location.pathname === '/ai-studio' || location.pathname.startsWith('/ai-studio/');

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 180);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);

  useEffect(() => {
    const handleOpenChat = () => setChatOpen(true);
    window.addEventListener('open-hassaan-chat', handleOpenChat);
    return () => window.removeEventListener('open-hassaan-chat', handleOpenChat);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const founderMind = partners.qsMinds.visionaryMinds?.find(
    (m) => m.id === 'mind-hassaan'
  );
  const resolvedAvatar =
    profile.portraitImage?.trim() ||
    partners.qsMinds.founderImage?.trim() ||
    founderMind?.portraitImage?.trim() ||
    '';
  const hasAvatar = Boolean(resolvedAvatar) && !avatarFailed;
  const showScrolledDock = !isQsMindsRoute && isScrolled;
  const studioNav = { path: '/ai-studio', label: siteConfig.sections!.aiStudio.navLabel };
  const navigation = isQsMindsRoute || siteConfig.navigation.some(item => item.path === studioNav.path)
    ? siteConfig.navigation
    : [...siteConfig.navigation.slice(0, 1), studioNav, ...siteConfig.navigation.slice(1)];

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 h-16 border-b backdrop-blur-md transition-colors duration-200 ${
          isQsMindsRoute
            ? 'border-[#1E3252] bg-[#070F1D]/95'
            : 'border-slate-200/90 bg-white/95'
        }`}
      >
        <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between gap-2 px-4 sm:px-6 lg:gap-4 lg:px-8">
          <Link
            to={isQsMindsRoute ? '/qs-minds' : '/'}
            className="flex min-w-0 items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB]"
          >
            {isQsMindsRoute ? (
              <span className="logo-plate-light inline-flex items-center rounded-sm border border-slate-200 bg-white px-2.5 py-1 shadow-sm">
                <img
                  src={QS_MINDS_LOGO_PATH}
                  alt="QS Minds"
                  className="h-5 w-auto object-contain"
                />
              </span>
            ) : isProductRoute ? (
              <span className="flex min-w-0 items-center gap-2"><span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[#081629] text-[#38BDF8]"><Cpu className="h-5 w-5" aria-hidden="true" /></span><span className="min-w-0"><span className="block font-display text-xs font-bold leading-tight text-[#081629] sm:text-sm">{siteConfig.sections!.aiStudio.productName}</span><span className="hidden text-[10px] text-slate-500 sm:block">by {profile.name}</span></span></span>
            ) : (
              <>
                <span
                  aria-hidden={!showScrolledDock}
                  className={`flex shrink-0 items-center justify-center overflow-hidden rounded-full border-[#2563EB] bg-[#0B1930] transition-all duration-200 ${
                    showScrolledDock
                      ? 'mr-2.5 h-9 w-9 scale-100 border-2 opacity-100 shadow-sm'
                      : 'mr-0 h-9 w-0 scale-75 border-0 opacity-0'
                  }`}
                >
                  {hasAvatar ? (
                    <img
                      src={resolvedAvatar}
                      alt={profile.name}
                      onError={() => setAvatarFailed(true)}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-top"
                    />
                  ) : (
                    <User className="h-4 w-4 text-[#60A5FA]" strokeWidth={1.75} />
                  )}
                </span>
                <span className="block max-w-[155px] font-display text-xs font-bold leading-tight tracking-tight text-[#0B1930] sm:max-w-[230px] sm:text-sm lg:max-w-[195px] xl:max-w-[245px]">
                  {profile.name}
                  <span className="block text-[10px] font-medium text-slate-500">Portfolio</span>
                </span>
              </>
            )}
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden xl:flex items-center gap-3 xl:gap-3.5"
          >
            {navigation.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `relative py-1 text-xs xl:text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB] ${
                    isActive
                      ? isQsMindsRoute
                        ? 'text-white after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:bg-[#38BDF8]'
                        : 'text-[#0B1930] after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:bg-[#2563EB]'
                      : isQsMindsRoute
                        ? 'text-slate-300 hover:text-white'
                        : 'text-[#334155] hover:text-[#0B1930]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            {/* Direct Switch Button: Hassaan Yasir Portfolio <-> QS Minds Page */}
            <div
              role="group"
              aria-label="Switch between Hassaan Yasir Portfolio and QS Minds"
              className={`inline-flex items-center rounded-sm border p-0.5 ${
                isQsMindsRoute
                  ? 'border-[#263F66] bg-[#0B172B]'
                  : 'border-slate-300 bg-[#F1F5F9]'
              }`}
            >
              <button
                type="button"
                onClick={() => {
                  if (location.pathname !== '/') navigate('/');
                }}
                aria-pressed={!isQsMindsRoute}
                title="Industrial AI Studio"
                className={`inline-flex h-8 sm:h-7 items-center justify-center rounded-sm px-2 sm:px-2.5 text-[11px] font-semibold whitespace-nowrap transition-colors ${
                  !isQsMindsRoute
                    ? 'bg-[#0B1930] text-white shadow-xs'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <span className="hidden sm:inline xl:hidden 2xl:inline">AI Studio</span>
                <span className="sm:hidden xl:inline 2xl:hidden">Studio</span>
              </button>
              <button
                type="button"
                onClick={() => navigate('/qs-minds')}
                aria-pressed={isQsMindsRoute}
                title="Go to QS Minds"
                className={`inline-flex h-8 sm:h-7 items-center justify-center gap-1.5 rounded-sm px-2 sm:px-2.5 text-[11px] font-semibold whitespace-nowrap transition-colors ${
                  isQsMindsRoute
                    ? 'bg-[#2563EB] text-white shadow-xs'
                    : 'text-[#334155] hover:text-[#0B1930]'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`h-1.5 w-1.5 rounded-xs ${
                    isQsMindsRoute ? 'bg-[#38BDF8]' : 'bg-[#2563EB]'
                  }`}
                />
                <span>QS Minds</span>
              </button>
            </div>

            {!isQsMindsRoute && (
              <button
                type="button"
                onClick={() => setChatOpen(true)}
                aria-label="Chat with Hassaan to connect and discuss"
                className={`inline-flex h-10 sm:h-9 items-center justify-center gap-1.5 rounded-sm border px-3 text-xs font-semibold whitespace-nowrap shrink-0 transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                  showScrolledDock
                    ? 'industrial-btn-3d border-[#2563EB] bg-[#2563EB] text-white hover:bg-[#1D4ED8]'
                    : 'border-slate-300 bg-white text-[#0B1930] hover:border-[#0B1930] hover:bg-[#F1F5F9]'
                }`}
              >
                <MessageSquare className="h-4 w-4 sm:h-3.5 sm:w-3.5" />
                <span className="hidden sm:inline">
                  {showScrolledDock ? 'Chat Now' : 'Chat'}
                </span>
              </button>
            )}

            <Link
              to={
                isQsMindsRoute
                  ? '/contact?service=Business%20Consulting'
                  : siteConfig.primaryCta.path
              }
              className={`industrial-btn-3d hidden items-center justify-center rounded-sm bg-[#2563EB] px-3.5 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1930] ${
                showScrolledDock ? '2xl:inline-flex' : 'md:inline-flex xl:hidden 2xl:inline-flex'
              }`}
            >
              {isQsMindsRoute ? 'Collaborate' : siteConfig.primaryCta.label}
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className={`inline-flex h-10 w-10 items-center justify-center rounded-sm border transition-colors focus-visible:outline-2 focus-visible:outline-[#2563EB] xl:hidden ${
                isQsMindsRoute
                  ? 'border-[#263F66] text-white hover:bg-[#0E1C33]'
                  : 'border-slate-300 bg-white text-[#0B1930] hover:bg-[#F1F5F9]'
              }`}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div
            id="mobile-navigation"
            className={`max-h-[calc(100dvh-4rem)] overflow-y-auto border-b shadow-xl xl:hidden ${
              isQsMindsRoute
                ? 'border-[#1E3252] bg-[#081224]'
                : 'border-slate-200 bg-white'
            }`}
          >
            <nav
              aria-label="Mobile navigation"
              className="mx-auto flex max-w-[1200px] flex-col px-4 py-4 sm:px-6"
            >
              {navigation.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === '/'}
                  className={({ isActive }) =>
                    `flex min-h-[50px] items-center justify-between border-b px-1 py-3 text-base font-medium transition-colors ${
                      isQsMindsRoute ? 'border-[#1E3252]' : 'border-slate-100'
                    } ${
                      isActive
                        ? isQsMindsRoute
                          ? 'text-[#38BDF8]'
                          : 'text-[#2563EB]'
                        : isQsMindsRoute
                          ? 'text-slate-200 hover:text-white'
                          : 'text-[#0B1930] hover:text-[#2563EB]'
                    }`
                  }
                >
                  <span>{item.label}</span>
                  <ChevronRight className="h-4 w-4 opacity-50" />
                </NavLink>
              ))}
              <div className="flex flex-col gap-3 pt-5">
                {!isQsMindsRoute && (
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      setChatOpen(true);
                    }}
                    className="flex min-h-[50px] w-full items-center justify-center gap-2 rounded-sm border border-[#0B1930] bg-white px-5 py-3 text-[15px] font-semibold text-[#0B1930]"
                  >
                    <MessageSquare className="h-4 w-4 text-[#2563EB]" />
                    <span>Chat &amp; Connect with Hassaan</span>
                  </button>
                )}
                <Link
                  to={
                    isQsMindsRoute
                      ? '/contact?service=Business%20Consulting'
                      : siteConfig.primaryCta.path
                  }
                  className="industrial-btn-3d flex min-h-[50px] w-full items-center justify-center rounded-sm bg-[#2563EB] px-5 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
                >
                  {isQsMindsRoute ? 'Collaborate With QS Minds' : siteConfig.primaryCta.label}
                </Link>
              </div>
            </nav>
          </div>
        )}
      </header>

      <ConnectChatDrawer open={chatOpen} onClose={() => setChatOpen(false)} />
    </>
  );
}

