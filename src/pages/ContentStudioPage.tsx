import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Check,
  CloudUpload,
  Download,
  Info,
  LogOut,
  RotateCcw,
  Save,
} from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';
import { useWorkspaceAuth } from '../context/WorkspaceAuthContext';
import { usePageMeta } from '../hooks/usePageMeta';
import { driveApi, WorkspaceAuthError } from '../lib/workspaceApi';
import { downloadJsonFile } from '../lib/mediaUtils';
import { ConfirmActionModal } from '../components/ConfirmActionModal';
import { GoogleSignInButton } from '../components/GoogleSignInButton';
import { ProfileTimelineEditor } from '../components/studio/ProfileTimelineEditor';
import { ProjectsStudioEditor } from '../components/studio/ProjectsStudioEditor';
import { ServicesAndPartnersEditor } from '../components/studio/ServicesAndPartnersEditor';
import { CredentialsStudioEditor } from '../components/studio/CredentialsStudioEditor';
import { PageSectionsEditor } from '../components/studio/PageSectionsEditor';
import { Logo3DEditor } from '../components/studio/Logo3DEditor';

type StudioTab =
  | 'profile'
  | 'projects'
  | 'services'
  | 'credentials'
  | 'sections'
  | 'branding';

export function ContentStudioPage() {
  const {
    content,
    hasCustomEdits,
    hasUnsavedServerChanges,
    lastSavedAt,
    updateProfile,
    updateProjects,
    updateServices,
    updateCredentials,
    updatePartners,
    updateSiteConfig,
    saveToServer,
    resetToDefaults,
  } = useSiteContent();

  const {
    user,
    isOwner,
    isCheckingAuth,
    needsAuth,
    token,
    authNotice,
    signIn,
    signInOwner,
    signOut,
    isSigningIn,
    invalidateToken,
  } = useWorkspaceAuth();

  const [activeTab, setActiveTab] = useState<StudioTab>('profile');
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);
  const [confirmDriveBackupOpen, setConfirmDriveBackupOpen] = useState(false);
  const [confirmDeleteProjectSlug, setConfirmDeleteProjectSlug] = useState<
    string | null
  >(null);
  const [savingToServer, setSavingToServer] = useState(false);
  const [backingUp, setBackingUp] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  usePageMeta({
    title: 'Visual Content Studio — Private Owner Access | Hassaan Yasir',
    description:
      'Private owner website editor for profile, timeline, projects, services, QS Minds, credentials, branding, and live publishing.',
  });

  if (isCheckingAuth) {
    return (
      <section className="mx-auto max-w-[1200px] px-4 py-20 sm:px-6 lg:px-8">
        <div className="space-y-4 border border-slate-200 bg-white p-10">
          <div className="h-6 w-56 animate-pulse bg-[#F1F5F9]" />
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
            Private Owner Content Studio
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#334155]">
            Signed-in account ({user.email}) is not authorized to edit this website. Only the verified site owner can sign in here.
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

  if (!isOwner) {
    return (
      <div>
        <section className="border-b border-slate-200 bg-[#F1F5F9] py-14 lg:py-20">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
            <p className="text-xs font-semibold text-[#2563EB]">
              Private Owner Access
            </p>
            <h1 className="mt-2 max-w-3xl font-display text-3xl font-bold tracking-tight text-[#0B1930] [text-wrap:balance] sm:text-4xl">
              Drag &amp; Drop Content Studio
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#334155]">
              Sign in with the site owner Google account to edit portfolio content and publish live updates.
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
                Content Studio is private and hidden from public navigation. Sign in with your authorized Google account to manage website content.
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
                <GoogleSignInButton
                  onClick={signInOwner}
                  disabled={isSigningIn}
                  label="Sign in as Site Owner"
                />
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

  const handleSaveToWebsiteFiles = async () => {
    setSavingToServer(true);
    setErrorMessage(null);
    setStatusMessage(null);
    try {
      const savedAt = await saveToServer(token);
      setStatusMessage(
        `Saved live (${new Date(
          savedAt
        ).toLocaleTimeString()}). Every text, image, and section update is now live on your domain with no republishing needed.`
      );
    } catch (err) {
      const status = (err as { status?: number }).status;
      if (status === 401) {
        invalidateToken('Google asset session expired. Live cloud content saved; sign in again if you need Drive backup or asset uploads.');
        return;
      }
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'Unable to save content changes.'
      );
    } finally {
      setSavingToServer(false);
    }
  };

  const handleDriveBackup = async () => {
    if (!token) return;
    setBackingUp(true);
    setErrorMessage(null);
    setStatusMessage(null);
    try {
      const backupBlob = new Blob([JSON.stringify(content, null, 2)], {
        type: 'application/json',
      });
      const timestamp = new Date().toISOString().slice(0, 10);
      const file = new File(
        [backupBlob],
        `hassaan-yasir-portfolio-content-${timestamp}.json`,
        { type: 'application/json' }
      );
      const uploaded = await driveApi.uploadFile(token, file);
      setConfirmDriveBackupOpen(false);
      setStatusMessage(
        `Saved backup "${uploaded.name}" to your Google Drive.`
      );
    } catch (err) {
      setConfirmDriveBackupOpen(false);
      if (err instanceof WorkspaceAuthError) {
        invalidateToken(err.message);
        return;
      }
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'Failed to back up content to Google Drive.'
      );
    } finally {
      setBackingUp(false);
    }
  };

  const confirmDeleteProject = () => {
    if (!confirmDeleteProjectSlug) return;
    updateProjects(
      content.projects.filter((p) => p.slug !== confirmDeleteProjectSlug)
    );
    setConfirmDeleteProjectSlug(null);
    setStatusMessage('Project removed. Remember to Save Changes to Website.');
  };

  return (
    <div>
      {/* Header + Owner Save Bar */}
      <section className="border-b border-slate-200 bg-[#0B1930] py-10 text-white">
        <div className="mx-auto flex max-w-[1200px] flex-col justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div>
            <p className="text-xs font-semibold text-[#60A5FA]">
              Private Owner CMS
            </p>
            <h1 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
              Drag &amp; Drop Content Studio
            </h1>
            <p className="mt-1.5 max-w-2xl text-xs leading-relaxed text-slate-300">
              Edit any section or drop images/PDFs, then click{' '}
              <strong className="text-white">Save Changes to Website</strong>. Updates publish live to your domain immediately without needing to republish.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleSaveToWebsiteFiles}
              disabled={savingToServer}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-[#2563EB] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8] disabled:opacity-60"
            >
              <Save className="h-4 w-4" />
              <span>
                {savingToServer
                  ? 'Saving Live...'
                  : hasUnsavedServerChanges
                    ? 'Save Changes to Website *'
                    : 'Save Changes to Website'}
              </span>
            </button>

            {hasCustomEdits && (
              <button
                type="button"
                onClick={() => setConfirmResetOpen(true)}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-sm border border-slate-600 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:border-white hover:bg-slate-900"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Discard Draft</span>
              </button>
            )}

            <Link
              to="/workspace"
              className="inline-flex min-h-[44px] items-center rounded-sm border border-slate-600 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:border-white hover:bg-slate-900"
            >
              Workspace
            </Link>

            <button
              type="button"
              onClick={signOut}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-sm border border-slate-600 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:border-white hover:bg-slate-900"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </section>

      {/* Status Banner */}
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-2 px-4 py-2.5 text-xs text-slate-600 sm:px-6 lg:px-8">
          <span>
            Signed in as owner <strong className="text-[#0B1930]">{user?.email}</strong> — real-time cloud publishing active (all text, photos, and PDFs update live without republishing).
          </span>
          {lastSavedAt && (
            <span className="font-medium text-[#2563EB]">
              Last published live at {new Date(lastSavedAt).toLocaleTimeString()}
            </span>
          )}
        </div>
      </div>

      {/* Tabs */}
      <section className="border-b border-slate-200 bg-[#F1F5F9]">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 py-4">
            {[
              { id: 'profile', label: '1. Hero, Slideshow & Timeline' },
              { id: 'projects', label: '2. Projects & Galleries' },
              { id: 'services', label: '3. Services, Logos & QS Minds' },
              { id: 'credentials', label: '4. Credentials' },
              { id: 'sections', label: '5. Page Copy, Sprints & SEO' },
              { id: 'branding', label: '6. Branding, 3D Logo & Contact' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as StudioTab)}
                className={`min-h-[40px] rounded-sm px-4 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                  activeTab === tab.id
                    ? 'bg-[#0B1930] text-white'
                    : 'border border-slate-200 bg-white text-[#334155] hover:text-[#0B1930]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Main Editor Body */}
      <section className="bg-white py-10 lg:py-12">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          {statusMessage && (
            <div className="mb-6 flex items-center gap-2 border border-slate-200 bg-[#F1F5F9] px-4 py-3 text-xs font-medium text-[#0B1930]">
              <Check className="h-4 w-4 shrink-0 text-[#2563EB]" />
              <span>{statusMessage}</span>
            </div>
          )}

          {errorMessage && (
            <div
              role="alert"
              className="mb-6 border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-800"
            >
              {errorMessage}
            </div>
          )}

          {activeTab === 'profile' && (
            <ProfileTimelineEditor
              profile={content.profile}
              onChange={updateProfile}
            />
          )}

          {activeTab === 'projects' && (
            <ProjectsStudioEditor
              projects={content.projects}
              onChange={updateProjects}
              onRequestDelete={(slug) => setConfirmDeleteProjectSlug(slug)}
            />
          )}

          {activeTab === 'services' && (
            <ServicesAndPartnersEditor
              services={content.services}
              partners={content.partners}
              onServicesChange={updateServices}
              onPartnersChange={updatePartners}
            />
          )}

          {activeTab === 'credentials' && (
            <CredentialsStudioEditor
              credentials={content.credentials}
              onChange={updateCredentials}
            />
          )}

          {activeTab === 'sections' && (
            <PageSectionsEditor
              siteConfig={content.siteConfig}
              onChange={updateSiteConfig}
            />
          )}

          {activeTab === 'branding' && (
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="space-y-6 lg:col-span-6">
                <div className="border border-slate-200 bg-[#F1F5F9] p-6 space-y-4">
                  <h2 className="font-display text-lg font-bold text-[#0B1930]">
                    Site Branding, Header &amp; Footer
                  </h2>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold text-[#0B1930]">
                        Wordmark / Site Name
                      </label>
                      <input
                        type="text"
                        value={content.siteConfig.siteName}
                        onChange={(e) =>
                          updateSiteConfig({
                            ...content.siteConfig,
                            siteName: e.target.value,
                          })
                        }
                        className="mt-1 h-10 w-full rounded-sm border border-slate-300 bg-white px-3 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#0B1930]">
                        Primary Header CTA Label
                      </label>
                      <input
                        type="text"
                        value={content.siteConfig.primaryCta.label}
                        onChange={(e) =>
                          updateSiteConfig({
                            ...content.siteConfig,
                            primaryCta: {
                              ...content.siteConfig.primaryCta,
                              label: e.target.value,
                            },
                          })
                        }
                        className="mt-1 h-10 w-full rounded-sm border border-slate-300 bg-white px-3 text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#0B1930]">
                      Browser Title Suffix
                    </label>
                    <input
                      type="text"
                      value={content.siteConfig.siteTitleSuffix}
                      onChange={(e) =>
                        updateSiteConfig({
                          ...content.siteConfig,
                          siteTitleSuffix: e.target.value,
                        })
                      }
                      className="mt-1 h-10 w-full rounded-sm border border-slate-300 bg-white px-3 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#0B1930]">
                      Footer Primary Tagline
                    </label>
                    <input
                      type="text"
                      value={content.siteConfig.primaryTagline}
                      onChange={(e) =>
                        updateSiteConfig({
                          ...content.siteConfig,
                          primaryTagline: e.target.value,
                        })
                      }
                      className="mt-1 h-10 w-full rounded-sm border border-slate-300 bg-white px-3 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#0B1930]">
                      Footer Secondary Tagline
                    </label>
                    <input
                      type="text"
                      value={content.siteConfig.secondaryTagline}
                      onChange={(e) =>
                        updateSiteConfig({
                          ...content.siteConfig,
                          secondaryTagline: e.target.value,
                        })
                      }
                      className="mt-1 h-10 w-full rounded-sm border border-slate-300 bg-white px-3 text-sm"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold text-[#0B1930]">
                        Copyright Holder
                      </label>
                      <input
                        type="text"
                        value={content.siteConfig.copyrightHolder}
                        onChange={(e) =>
                          updateSiteConfig({
                            ...content.siteConfig,
                            copyrightHolder: e.target.value,
                          })
                        }
                        className="mt-1 h-10 w-full rounded-sm border border-slate-300 bg-white px-3 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#0B1930]">
                        Footer Location
                      </label>
                      <input
                        type="text"
                        value={content.siteConfig.location}
                        onChange={(e) =>
                          updateSiteConfig({
                            ...content.siteConfig,
                            location: e.target.value,
                          })
                        }
                        className="mt-1 h-10 w-full rounded-sm border border-slate-300 bg-white px-3 text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#0B1930]">
                      Availability Notice (Contact &amp; Footer)
                    </label>
                    <textarea
                      rows={2}
                      value={content.siteConfig.availabilityNotice}
                      onChange={(e) =>
                        updateSiteConfig({
                          ...content.siteConfig,
                          availabilityNotice: e.target.value,
                        })
                      }
                      className="mt-1 w-full rounded-sm border border-slate-300 bg-white p-3 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#0B1930]">
                      Navigation Menu Labels
                    </label>
                    <div className="mt-2 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                      {content.siteConfig.navigation.map((navItem, idx) => (
                        <div key={navItem.path}>
                          <span className="block text-[10px] font-medium text-slate-500">
                            {navItem.path}
                          </span>
                          <input
                            type="text"
                            value={navItem.label}
                            onChange={(e) => {
                              const nextNav = [
                                ...content.siteConfig.navigation,
                              ];
                              nextNav[idx] = {
                                ...navItem,
                                label: e.target.value,
                              };
                              updateSiteConfig({
                                ...content.siteConfig,
                                navigation: nextNav,
                              });
                            }}
                            className="mt-0.5 h-9 w-full rounded-sm border border-slate-300 bg-white px-2.5 text-xs text-[#0B1930]"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="border border-slate-200 bg-[#F1F5F9] p-6 space-y-4">
                  <h2 className="font-display text-lg font-bold text-[#0B1930]">
                    Contact Channels
                  </h2>
                  <div>
                    <label className="block text-xs font-semibold text-[#0B1930]">
                      Corporate Email
                    </label>
                    <input
                      type="email"
                      value={content.siteConfig.contact.email}
                      onChange={(e) =>
                        updateSiteConfig({
                          ...content.siteConfig,
                          contact: {
                            ...content.siteConfig.contact,
                            email: e.target.value,
                          },
                        })
                      }
                      className="mt-1 h-10 w-full rounded-sm border border-slate-300 bg-white px-3 text-sm"
                    />
                  </div>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold text-[#0B1930]">
                        LinkedIn URL
                      </label>
                      <input
                        type="url"
                        value={content.siteConfig.contact.linkedinUrl}
                        onChange={(e) =>
                          updateSiteConfig({
                            ...content.siteConfig,
                            contact: {
                              ...content.siteConfig.contact,
                              linkedinUrl: e.target.value,
                            },
                          })
                        }
                        className="mt-1 h-10 w-full rounded-sm border border-slate-300 bg-white px-3 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#0B1930]">
                        LinkedIn Label
                      </label>
                      <input
                        type="text"
                        value={content.siteConfig.contact.linkedinLabel}
                        onChange={(e) =>
                          updateSiteConfig({
                            ...content.siteConfig,
                            contact: {
                              ...content.siteConfig.contact,
                              linkedinLabel: e.target.value,
                            },
                          })
                        }
                        className="mt-1 h-10 w-full rounded-sm border border-slate-300 bg-white px-3 text-xs"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#0B1930]">
                      WhatsApp Number
                    </label>
                    <input
                      type="text"
                      value={content.siteConfig.contact.whatsappDisplay}
                      onChange={(e) =>
                        updateSiteConfig({
                          ...content.siteConfig,
                          contact: {
                            ...content.siteConfig.contact,
                            whatsappDisplay: e.target.value,
                            whatsappNumber: e.target.value,
                          },
                        })
                      }
                      className="mt-1 h-10 w-full rounded-sm border border-slate-300 bg-white px-3 text-sm"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-6 lg:col-span-6">
                <Logo3DEditor
                  logo3d={content.siteConfig.logo3d}
                  onChange={(nextLogo3d) =>
                    updateSiteConfig({
                      ...content.siteConfig,
                      logo3d: nextLogo3d,
                    })
                  }
                />

                <div className="border border-slate-200 bg-white p-6">
                  <h2 className="font-display text-lg font-bold text-[#0B1930]">
                    Download JSON Files (For GitHub / Static Hosting)
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#334155]">
                    Download individual JSON files if you want to commit them directly to a GitHub repository.
                  </p>
                  <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                    {[
                      { name: 'profile.json', data: content.profile },
                      { name: 'projects.json', data: content.projects },
                      { name: 'services.json', data: content.services },
                      { name: 'credentials.json', data: content.credentials },
                      { name: 'partners.json', data: content.partners },
                      { name: 'siteConfig.json', data: content.siteConfig },
                    ].map((item) => (
                      <button
                        key={item.name}
                        type="button"
                        onClick={() => downloadJsonFile(item.name, item.data)}
                        className="inline-flex h-10 items-center justify-center gap-1.5 rounded-sm border border-slate-300 bg-white px-3 text-xs font-semibold text-[#0B1930] hover:border-[#2563EB]"
                      >
                        <Download className="h-3.5 w-3.5 text-[#2563EB]" />
                        <span>{item.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="border border-slate-200 bg-white p-6">
                  <h2 className="font-display text-lg font-bold text-[#0B1930]">
                    Back Up Content to Google Drive
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#334155]">
                    Save a timestamped backup of all website content to your Google Drive.
                  </p>
                  <div className="mt-4">
                    {needsAuth ? (
                      <GoogleSignInButton
                        onClick={signIn}
                        disabled={isSigningIn}
                      />
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDriveBackupOpen(true)}
                        className="inline-flex h-10 items-center gap-2 rounded-sm bg-[#2563EB] px-4 text-xs font-semibold text-white hover:bg-[#1D4ED8]"
                      >
                        <CloudUpload className="h-4 w-4" />
                        <span>Save Backup to Google Drive</span>
                      </button>
                    )}
                  </div>
                </div>

                <div className="border border-slate-200 bg-[#F1F5F9] p-6">
                  <div className="flex items-center gap-2">
                    <Info className="h-4 w-4 text-[#2563EB]" />
                    <h2 className="font-display text-base font-bold text-[#0B1930]">
                      Instant Live Publishing
                    </h2>
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#334155]">
                    1. Edit any section or drag &amp; drop photos/PDFs directly inside Content Studio (on your live domain at <strong>/studio</strong> or in preview).
                    <br />
                    2. Click <strong>Save Changes to Website</strong> at the top of this page.
                    <br />
                    3. All updates—including text, portraits, project images, PDFs, and branding—go live immediately on your published domain with zero republishing needed.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      <ConfirmActionModal
        open={confirmResetOpen}
        title="Discard Unsaved Browser Draft?"
        description="This clears local unsaved browser edits and reloads the saved website content."
        confirmLabel="Discard Draft"
        destructive
        onConfirm={() => {
          resetToDefaults();
          setConfirmResetOpen(false);
          setStatusMessage('Reloaded saved website content.');
        }}
        onCancel={() => setConfirmResetOpen(false)}
      />

      <ConfirmActionModal
        open={Boolean(confirmDeleteProjectSlug)}
        title="Remove Project from Portfolio?"
        description="Confirm removing this project from your portfolio list."
        confirmLabel="Remove Project"
        destructive
        onConfirm={confirmDeleteProject}
        onCancel={() => setConfirmDeleteProjectSlug(null)}
      />

      <ConfirmActionModal
        open={confirmDriveBackupOpen}
        title="Save Content Backup to Google Drive?"
        description="This uploads a JSON backup file of your current site content to your connected Google Drive."
        confirmLabel="Upload Backup"
        isBusy={backingUp}
        onConfirm={handleDriveBackup}
        onCancel={() => setConfirmDriveBackupOpen(false)}
      />
    </div>
  );
}
