import { Link, useLocation } from 'react-router-dom';
import { useSiteContent } from '../context/SiteContentContext';
import { useWorkspaceAuth } from '../context/WorkspaceAuthContext';

export function Footer() {
  const { content: { profile, siteConfig } } = useSiteContent();
  const { isOwner } = useWorkspaceAuth();
  const { pathname, search } = useLocation();
  const isQs = pathname === '/qs-minds';
  const isStudio = pathname === '/' || pathname.startsWith('/ai-studio') || pathname === '/services' ||
    (pathname === '/contact' && new URLSearchParams(search).get('from') === 'studio');
  const brand = isQs ? 'QS Minds' : isStudio ? siteConfig.sections!.aiStudio.productName : profile.name;
  return (
    <footer className="border-t border-slate-200 bg-[#F8FAFC] text-slate-600">
      <div className="mx-auto flex max-w-[1050px] flex-col gap-3 px-4 py-5 text-xs sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <span>© {new Date().getFullYear()} {brand}</span>
        {isOwner && <div className="flex flex-wrap gap-4"><Link to="/studio" className="font-semibold text-[#2563EB] hover:underline">Content Studio</Link><Link to="/workspace" className="font-semibold text-[#2563EB] hover:underline">Workspace</Link></div>}
        {!isOwner && !isQs && <Link to={isStudio?'/contact?from=studio':'/contact?from=personal'} className="inline-flex min-h-8 items-center font-semibold text-[#2563EB] hover:underline">Contact</Link>}
      </div>
    </footer>
  );
}
