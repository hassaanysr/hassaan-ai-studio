/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { lazy, Suspense, useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { SiteContentProvider, useSiteContent } from './context/SiteContentContext';
import { WorkspaceAuthProvider } from './context/WorkspaceAuthContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Executive3DLoader } from './components/Executive3DLoader';
import { Layout } from './components/Layout';
const BusinessAssessmentPage = lazy(() => import('./pages/BusinessAssessmentPage').then(module => ({ default: module.BusinessAssessmentPage })));
import { AIStudioPage } from './pages/AIStudioPage';
import { HomePage } from './pages/HomePage';
const AboutPage = lazy(() => import('./pages/AboutPage').then(module => ({ default: module.AboutPage })));
const ServicesPage = lazy(() => import('./pages/ServicesPage').then(module => ({ default: module.ServicesPage })));
const ProjectsPage = lazy(() => import('./pages/ProjectsPage').then(module => ({ default: module.ProjectsPage })));
const ProjectDetailPage = lazy(() => import('./pages/ProjectDetailPage').then(module => ({ default: module.ProjectDetailPage })));
const QsMindsPage = lazy(() => import('./pages/QsMindsPage').then(module => ({ default: module.QsMindsPage })));
const CredentialsPage = lazy(() => import('./pages/CredentialsPage').then(module => ({ default: module.CredentialsPage })));
const ContactPage = lazy(() => import('./pages/ContactPage').then(module => ({ default: module.ContactPage })));
const WorkspacePage = lazy(() => import('./pages/WorkspacePage').then(module => ({ default: module.WorkspacePage })));
const ContentStudioPage = lazy(() => import('./pages/ContentStudioPage').then(module => ({ default: module.ContentStudioPage })));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage').then(module => ({ default: module.NotFoundPage })));

function AppRoutes() {
  const { isInitialLoading } = useSiteContent();
  const [minDelayDone, setMinDelayDone] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [isExiting, setIsExiting] = useState(false);
  const [showLoader, setShowLoader] = useState(true);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const duration = prefersReducedMotion ? 0 : 320;
    const timer = window.setTimeout(() => {
      setMinDelayDone(true);
    }, duration);
    const maxTimer = window.setTimeout(() => setDismissed(true), prefersReducedMotion ? 0 : 650);
    return () => { window.clearTimeout(timer); window.clearTimeout(maxTimer); };
  }, []);

  useEffect(() => {
    if (!showLoader) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' || event.key === 'Enter') {
        setDismissed(true);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [showLoader]);

  useEffect(() => {
    if (!showLoader) return;
    const readyToExit = (minDelayDone && !isInitialLoading) || dismissed;
    if (!readyToExit) return;

    setIsExiting(true);
    const unmountTimer = window.setTimeout(() => {
      setShowLoader(false);
    }, 500);
    return () => window.clearTimeout(unmountTimer);
  }, [dismissed, isInitialLoading, minDelayDone, showLoader]);

  return (
    <>
      <BrowserRouter>
        <Layout>
          <Suspense fallback={<div role="status" className="mx-auto max-w-[1050px] px-4 py-10 text-sm text-slate-600">Loading…</div>}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/ai-studio" element={<AIStudioPage />} />
            <Route path="/ai-studio/assessment" element={<BusinessAssessmentPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/projects/:slug" element={<ProjectDetailPage />} />
            <Route path="/qs-minds" element={<QsMindsPage />} />
            <Route path="/credentials" element={<CredentialsPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/workspace" element={<WorkspacePage />} />
            <Route path="/studio" element={<ContentStudioPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
          </Suspense>
        </Layout>
      </BrowserRouter>

      {showLoader && (
        <Executive3DLoader
          isExiting={isExiting}
          onDismiss={() => setDismissed(true)}
        />
      )}
    </>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <SiteContentProvider>
        <WorkspaceAuthProvider>
          <AppRoutes />
        </WorkspaceAuthProvider>
      </SiteContentProvider>
    </ErrorBoundary>
  );
}

