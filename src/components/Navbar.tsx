import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Cpu, UserRound, UsersRound } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';
import { ConnectChatDrawer } from './ConnectChatDrawer';

export function Navbar() {
  const { content: { profile, siteConfig } } = useSiteContent();
  const { pathname, search } = useLocation();
  const [chatOpen, setChatOpen] = useState(false);
  useEffect(() => {
    const open = () => setChatOpen(true);
    window.addEventListener('open-hassaan-chat', open);
    return () => window.removeEventListener('open-hassaan-chat', open);
  }, []);
  useEffect(() => { setChatOpen(false); }, [pathname]);
  const isQs = pathname === '/qs-minds';
  const isStudio = pathname === '/' || pathname.startsWith('/ai-studio') || pathname === '/services' ||
    (pathname === '/contact' && new URLSearchParams(search).get('from') === 'studio');
  const tabs = [
    { to: '/about', label: profile.name, Icon: UserRound, active: !isQs && !isStudio },
    { to: '/', label: siteConfig.sections!.aiStudio.productName, Icon: Cpu, active: isStudio },
    { to: '/qs-minds', label: 'QS Minds', Icon: UsersRound, active: isQs },
  ];
  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 h-16 border-b border-slate-200 bg-white/95 backdrop-blur-md">
        <nav aria-label="Choose website" className="mx-auto grid h-full max-w-[680px] grid-cols-[1fr_1.28fr_1fr] items-center gap-1.5 px-2 sm:gap-2 sm:px-6">
          {tabs.map(({to,label,Icon,active})=>(
            <Link key={to} to={to} aria-current={active?'page':undefined}
              className={'flex h-[48px] min-w-0 items-center justify-center gap-1.5 rounded-xl border px-1.5 text-center text-[11px] font-semibold leading-tight transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] sm:gap-2 sm:px-3 sm:text-sm '+(active?'border-[#081629] bg-[#081629] text-white shadow-sm':'border-slate-200 bg-[#F8FAFC] text-[#334155] hover:border-[#2563EB] hover:text-[#2563EB]')}>
              <Icon className={'h-4 w-4 shrink-0 sm:h-[18px] sm:w-[18px] '+(active?'text-[#38BDF8]':'text-[#2563EB]')} aria-hidden="true"/>
              <span className="min-w-0 break-words">{label}</span>
            </Link>
          ))}
        </nav>
      </header>
      <ConnectChatDrawer open={chatOpen} onClose={()=>setChatOpen(false)} />
    </>
  );
}
