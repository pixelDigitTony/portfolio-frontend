import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { Icon } from '@iconify/react';
import { motion } from 'motion/react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ScrollProgress from '@/components/motion/ScrollProgress';
import Hero from '@/components/sections/Hero';
import CareerHighlights from '@/components/sections/CareerHighlights';
import Skills from '@/components/sections/Skills';
import Experience from '@/components/sections/Experience';
import Education from '@/components/sections/Education';
import Contact from '@/components/sections/Contact';
import { fetchProjects } from '@/api/client';
import type { Project } from '@/types';

const WorkProjects = lazy(() => import('@/components/sections/WorkProjects'));
const PersonalProjects = lazy(() => import('@/components/sections/PersonalProjects'));

const PROJECT_RETRY_WINDOW_MS = 30_000;
const PROJECT_RETRY_INTERVAL_MS = 2_000;

function waitForRetry(delay: number, signal: AbortSignal) {
  return new Promise<void>((resolve, reject) => {
    const handleAbort = () => {
      window.clearTimeout(timer);
      reject(new DOMException('Project fetch cancelled', 'AbortError'));
    };
    const timer = window.setTimeout(() => {
      signal.removeEventListener('abort', handleAbort);
      resolve();
    }, delay);

    signal.addEventListener('abort', handleAbort, { once: true });
  });
}

function SectionLoader({ label = 'Loading projects' }: { label?: string }) {
  return (
    <section className="section-container animate-pulse" aria-busy="true" aria-label={label}>
      <div className="mb-10 max-w-2xl">
        <div className="h-3 w-32 bg-stellar-cyan/15" />
        <div className="mt-4 h-8 w-56 bg-starlight/10" />
        <div className="mt-4 h-4 w-full max-w-xl bg-nebula-mist/10" />
        <div className="mt-2 h-4 w-4/5 max-w-lg bg-nebula-mist/10" />
      </div>
      <div className="overflow-hidden border border-orbit-line bg-deep-space/75 lg:grid lg:grid-cols-[0.9fr_1.1fr]">
        <div className="h-56 bg-cosmic-slate/80 lg:h-full lg:min-h-96" />
        <div className="space-y-5 p-6 md:p-8">
          <div className="h-5 w-28 bg-uv-nebula/15" />
          <div className="h-7 w-2/3 bg-starlight/10" />
          <div className="space-y-2">
            <div className="h-4 w-full bg-nebula-mist/10" />
            <div className="h-4 w-11/12 bg-nebula-mist/10" />
            <div className="h-4 w-3/4 bg-nebula-mist/10" />
          </div>
          <div className="grid grid-cols-2 gap-3 pt-4">
            <div className="h-3 bg-stellar-cyan/10" />
            <div className="h-3 bg-stellar-cyan/10" />
          </div>
        </div>
      </div>
      <span className="sr-only">The project archive is loading.</span>
    </section>
  );
}

export default function Portfolio() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const requestController = useRef<AbortController | null>(null);

  const loadProjects = useCallback(async () => {
    requestController.current?.abort();
    const controller = new AbortController();
    requestController.current = controller;

    setLoading(true);
    setError(false);
    let retryDeadline: number | null = null;

    try {
      while (!controller.signal.aborted) {
        try {
          const nextProjects = await fetchProjects(controller.signal);
          if (!controller.signal.aborted) setProjects(nextProjects);
          return;
        } catch {
          if (controller.signal.aborted) return;

          retryDeadline ??= Date.now() + PROJECT_RETRY_WINDOW_MS;
          const retryTimeRemaining = retryDeadline - Date.now();
          if (retryTimeRemaining <= 0) {
            setError(true);
            return;
          }

          await waitForRetry(
            Math.min(PROJECT_RETRY_INTERVAL_MS, retryTimeRemaining),
            controller.signal
          );
        }
      }
    } catch {
      // Cancelling an in-flight retry is expected when the page unmounts or
      // the user starts a fresh retry cycle.
    } finally {
      if (requestController.current === controller) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    loadProjects();
    return () => requestController.current?.abort();
  }, [loadProjects]);

  useEffect(() => {
    if (loading || !window.location.hash) return;
    let frame = 0;
    let stopTimer = 0;

    const scrollToHash = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      const target = document.getElementById(id);
      target?.scrollIntoView();
    };

    const handleHashChange = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(scrollToHash);
    };

    const resizeObserver = new ResizeObserver(handleHashChange);
    resizeObserver.observe(document.body);

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange();
    stopTimer = window.setTimeout(() => resizeObserver.disconnect(), 3000);
    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(stopTimer);
      resizeObserver.disconnect();
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, [loading, projects.length]);

  const workProjects = projects.filter((project) => project.category === 'work');
  const personalProjects = projects.filter((project) => project.category === 'personal');

  return (
    <motion.div>
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <CareerHighlights />
        {loading ? (
          <SectionLoader label="Loading selected work" />
        ) : error ? (
          <section id="work-projects" className="section-container">
            <div className="flex flex-col items-start gap-4 border border-solar-flare/40 bg-deep-space p-6">
              <Icon icon="mdi:cloud-alert-outline" className="text-2xl text-solar-flare" aria-hidden="true" />
              <div>
                <h2 className="font-display text-xl font-semibold">Project archive is temporarily unavailable</h2>
                <p className="mt-2 text-nebula-mist">The rest of the portfolio is available while the project service reconnects.</p>
              </div>
              <button type="button" onClick={loadProjects} className="rounded-md border border-orbit-line px-4 py-2 text-sm text-stellar-cyan hover:border-stellar-cyan">Retry</button>
            </div>
          </section>
        ) : (
          <Suspense fallback={<SectionLoader />}>
            {workProjects.length > 0 && <WorkProjects projects={workProjects} />}
          </Suspense>
        )}
        <div className="border-y border-orbit-line bg-deep-space/35"><Experience /></div>
        <Skills />
        {loading ? (
          <div className="border-y border-orbit-line bg-deep-space/35">
            <SectionLoader label="Loading personal projects" />
          </div>
        ) : !error && personalProjects.length > 0 && (
          <div className="border-y border-orbit-line bg-deep-space/35">
            <Suspense fallback={<SectionLoader />}><PersonalProjects projects={personalProjects} /></Suspense>
          </div>
        )}
        <Education />
        <div className="border-t border-orbit-line bg-deep-space/35"><Contact /></div>
      </main>
      <Footer />
    </motion.div>
  );
}
