import React, { Suspense, lazy, useState, useEffect, useCallback } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import { useTheme } from './hooks/useTheme';
import { useActiveSection } from './hooks/useActiveSection';

import Navbar from './components/Navbar';
import Home from './pages/Home';

const loadFooter = () => import('./components/Footer');
const loadCommandPalette = () => import('./components/CommandPalette');
const loadRecruiterDrawer = () => import('./components/RecruiterDrawer');
const loadAnalytics = () =>
  import('@vercel/analytics/react').then((m) => ({ default: m.Analytics }));

const Footer = lazy(loadFooter);
const BackToTop = lazy(() => import('./components/BackToTop'));
const CommandPalette = lazy(loadCommandPalette);
const RecruiterDrawer = lazy(loadRecruiterDrawer);
const Analytics = lazy(loadAnalytics);
const CaseStudy = lazy(() => import('./pages/CaseStudy'));
const NotFound = lazy(() => import('./pages/NotFound'));

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const [isCommandOpen, setIsCommandOpen] = useState(false);
  const [hasLoadedCommand, setHasLoadedCommand] = useState(false);
  const [isRecruiterOpen, setIsRecruiterOpen] = useState(false);
  const [hasLoadedRecruiter, setHasLoadedRecruiter] = useState(false);
  const [mountDeferred, setMountDeferred] = useState(false);

  const openCommand = useCallback(() => {
    setHasLoadedCommand(true);
    setIsCommandOpen(true);
  }, []);

  const openRecruiter = useCallback(() => {
    setHasLoadedRecruiter(true);
    setIsRecruiterOpen(true);
  }, []);

  useEffect(() => {
    const handleGlobalKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setHasLoadedCommand(true);
        setIsCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, []);

  // Defer footer & non-critical background preloads until after first frame
  useEffect(() => {
    const initDeferred = () => {
      setMountDeferred(true);
      loadFooter();
      loadRecruiterDrawer();
      loadCommandPalette();
    };
    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(initDeferred, { timeout: 300 });
      return () => window.cancelIdleCallback(id);
    }
    const timer = setTimeout(initDeferred, 50);
    return () => clearTimeout(timer);
  }, []);

  // Apple-style specular card sheen: throttled with requestAnimationFrame to avoid layout thrashing
  useEffect(() => {
    let rafId = 0;
    let lastEvent = null;

    const handlePointerMove = (e) => {
      lastEvent = e;
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        if (!lastEvent || !lastEvent.target) return;
        const card = lastEvent.target.closest('.editorial-card');
        if (!card) return;
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mouse-x', `${lastEvent.clientX - rect.left}px`);
        card.style.setProperty('--mouse-y', `${lastEvent.clientY - rect.top}px`);
      });
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const activeSection = useActiveSection([
    'hero',
    'projects',
    'engineering',
    'about',
    'skills',
    'experience',
    'education',
    'contact',
  ]);

  const isProdAnalytics =
    typeof window !== 'undefined' &&
    !window.location.hostname.includes('localhost') &&
    !window.location.hostname.includes('127.0.0.1');

  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <div className="min-h-screen bg-bg text-text font-sans selection:bg-accent/30 selection:text-text relative">
        <Navbar
          activeSection={activeSection}
          theme={theme}
          toggleTheme={toggleTheme}
          onOpenCommand={openCommand}
          onOpenRecruiter={openRecruiter}
          onPrefetchCommand={loadCommandPalette}
          onPrefetchRecruiter={loadRecruiterDrawer}
        />

        {hasLoadedCommand && (
          <Suspense fallback={null}>
            <CommandPalette
              isOpen={isCommandOpen}
              setIsOpen={setIsCommandOpen}
              theme={theme}
              toggleTheme={toggleTheme}
              onOpenRecruiter={openRecruiter}
            />
          </Suspense>
        )}

        {hasLoadedRecruiter && (
          <Suspense fallback={null}>
            <RecruiterDrawer
              isOpen={isRecruiterOpen}
              onClose={() => setIsRecruiterOpen(false)}
            />
          </Suspense>
        )}

        <Suspense fallback={<div className="min-h-screen bg-bg" aria-hidden="true" />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects/:slug" element={<CaseStudy />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>

        {mountDeferred && (
          <Suspense fallback={null}>
            <Footer />
            <BackToTop />
            {isProdAnalytics && <Analytics />}
          </Suspense>
        )}
      </div>
    </BrowserRouter>
  );
}
