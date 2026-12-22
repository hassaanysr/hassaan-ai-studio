import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar,
  FileSpreadsheet,
  FolderOpen,
  LogOut,
  Mail,
} from 'lucide-react';
import { useWorkspaceAuth } from '../context/WorkspaceAuthContext';
import { usePageMeta } from '../hooks/usePageMeta';
import { GoogleSignInButton } from '../components/GoogleSignInButton';
import { DrivePanel } from '../components/workspace/DrivePanel';
import { SheetsPanel } from '../components/workspace/SheetsPanel';
import { GmailPanel } from '../components/workspace/GmailPanel';
import { CalendarPanel } from '../components/workspace/CalendarPanel';

type WorkspaceTab = 'drive' | 'sheets' | 'gmail' | 'calendar';

const TABS: Array<{ id: WorkspaceTab; label: string }> = [
  { id: 'drive', label: 'Google Drive' },
  { id: 'sheets', label: 'Google Sheets' },
  { id: 'gmail', label: 'Gmail' },
  { id: 'calendar', label: 'Google Calendar' },
];

export function WorkspacePage() {
  const {
    user,
    isOwner,
    isCheckingAuth,
    needsAuth,
    isSigningIn,
    authNotice,
    signIn,
    signOut,
  } = useWorkspaceAuth();
  const [activeTab, setActiveTab] = useState<WorkspaceTab>('drive');

  usePageMeta({
    title: 'Executive Workspace — Private Owner Access | Hassaan Yasir',
    description:
      'Private owner workspace for Google Drive, Sheets, Gmail, and Calendar.',
  });

  if (isCheckingAuth) {
    return (
      <section className="mx-auto max-w-[1200px] px-4 py-20 sm:px-6 lg:px-8">
        <div className="space-y-4 border border-slate-200 bg-white p-10">
          <div className="h-6 w-48 animate-pulse bg-[#F1F5F9]" />
          <div className="h-4 w-96 max-w-full animate-pulse bg-[#F1F5F9]" />
        </div>
      </section>
    );
  }

  if (user && !isOwner) {
    return (
      <section className="mx-auto max-w-[720px] px-4 py-20 sm:px-6 lg:px-8">
        <div className="border border-slate-200 bg-white p-8 sm:p-10">
          <p className="text-xs font-semibold text-red-700">Access Restricted</p>
          <h1 className="mt-2 font-display text-2xl font-bold text-[#0B1930]">
            Private Owner Workspace
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#334155]">
            Signed-in account ({user.email}) is not authorized to access this workspace. Only the site owner can sign in here.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={signOut}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-sm bg-[#0B1930] px-4 py-2 text-xs font-semibold text-white"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Sign Out</span>
            </button>
            <Link
              to="/"
              className="inline-flex min-h-[40px] items-center rounded-sm border border-slate-300 px-4 py-2 text-xs font-semibold text-[#0B1930]"
            >
              Return to Portfolio
            </Link>
          </div>
        </div>
      </section>
    );
  }

  if (needsAuth || !isOwner) {
    return (
      <div>
        <section className="border-b border-slate-200 bg-[#F1F5F9] py-14 lg:py-20">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
            <p className="text-xs font-semibold text-[#2563EB]">
              Private Owner Access
            </p>
            <h1 className="mt-2 max-w-3xl font-display text-3xl font-bold tracking-tight text-[#0B1930] [text-wrap:balance] sm:text-4xl">
              Executive Workspace Hub
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#334155]">
              Sign in with the site owner Google account to access private Drive, Sheets, Gmail, and Calendar tools.
            </p>
          </div>
        </section>

        <section className="bg-white py-14 lg:py-16">
          <div className="mx-auto max-w-[720px] px-4 sm:px-6 lg:px-8">
            <div className="border border-slate-200 bg-white p-8 sm:p-10">
              <h2 className="font-display text-xl font-bold text-[#0B1930]">
                Owner Sign-In Required
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#334155]">
                Authentication happens directly with Google in your browser. Access tokens remain strictly in memory for your active session.
              </p>

              {authNotice && (
                <div
                  role="alert"
                  className="mt-4 border border-amber-200 bg-amber-50 px-4 py-3 text-xs font-medium text-amber-900"
                >
                  {authNotice}
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <GoogleSignInButton onClick={signIn} disabled={isSigningIn} />
                <Link
                  to="/"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-sm border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-[#0B1930] transition-colors hover:border-[#0B1930]"
                >
                  Return to Portfolio
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div>
      {/* Authenticated Header */}
      <section className="border-b border-slate-200 bg-[#0B1930] py-10 text-white">
        <div className="mx-auto flex max-w-[1200px] flex-col justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <p className="text-xs font-semibold text-[#60A5FA]">
              Connected Google Workspace
            </p>
            <h1 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
              Executive Workspace Hub
            </h1>
            <p className="mt-1 text-xs text-slate-300">
              Signed in as {user?.displayName || user?.email} ({user?.email})
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/studio"
              className="inline-flex min-h-[40px] items-center rounded-sm bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
            >
              Drag &amp; Drop Content Studio
            </Link>
            <button
              type="button"
              onClick={signOut}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-sm border border-slate-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-white hover:bg-slate-900"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </section>

      {/* Workspace Tabs */}
      <section className="border-b border-slate-200 bg-[#F1F5F9]">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div
            role="tablist"
            aria-label="Google Workspace services"
            className="flex flex-wrap gap-2 py-4"
          >
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`min-h-[40px] rounded-sm px-4 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                    isActive
                      ? 'bg-[#0B1930] text-white'
                      : 'border border-slate-200 bg-white text-[#334155] hover:border-slate-300 hover:text-[#0B1930]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Active Workspace Service Panel */}
      <section className="bg-white py-10 lg:py-12">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          {activeTab === 'drive' && <DrivePanel />}
          {activeTab === 'sheets' && <SheetsPanel />}
          {activeTab === 'gmail' && <GmailPanel />}
          {activeTab === 'calendar' && <CalendarPanel />}
        </div>
      </section>
    </div>
  );
}
