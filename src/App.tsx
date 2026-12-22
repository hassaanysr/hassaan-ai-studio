/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { SiteContentProvider, useSiteContent } from './context/SiteContentContext';
import { WorkspaceAuthProvider } from './context/WorkspaceAuthContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Executive3DLoader } from './components/Executive3DLoader';
import { Layout } from './components/Layout';
import { BusinessAssessmentPage } from './pages/BusinessAssessmentPage';
import { AIStudioPage } from './pages/AIStudioPage';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { QsMindsPage } from './pages/QsMindsPage';
import { CredentialsPage } from './pages/CredentialsPage';
import { ContactPage } from './pages/ContactPage';
import { WorkspacePage } from './pages/WorkspacePage';
import { ContentStudioPage } from './pages/ContentStudioPage';
import { NotFoundPage } from './pages/NotFoundPage';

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
    const duration = prefersReducedMotion ? 320 : 1200;
    const timer = window.setTimeout(() => {
      setMinDelayDone(true);
    }, duration);
    return () => window.clearTimeout(timer);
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

