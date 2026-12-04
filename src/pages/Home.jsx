import React, { Suspense, lazy, useEffect } from 'react';
import Hero from '../components/Hero';
import TechMarquee from '../components/TechMarquee';

const loadBelowFold = () => import('../components/BelowFoldHome');
const BelowFoldHome = lazy(loadBelowFold);

export default function Home() {
  useEffect(() => {
    const rafId = window.requestAnimationFrame(() => {
      loadBelowFold();
    });
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  return (
    <main id="main-content">
      <Hero />
      <TechMarquee />
      <Suspense fallback={<div style={{ minHeight: '60vh' }} aria-hidden="true" />}>
        <BelowFoldHome />
      </Suspense>
    </main>
  );
}
