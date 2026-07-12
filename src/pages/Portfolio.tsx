import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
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

function SectionLoader() {
  return <div className="section-container h-48 animate-pulse border-y border-orbit-line bg-deep-space/30" aria-label="Loading projects" />;
}

export default function Portfolio() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const loadProjects = useCallback(async () => {
    setLoading(true);
    setError(false);
    try {
      setProjects(await fetchProjects());
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProjects();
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
          <SectionLoader />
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
        {!loading && !error && personalProjects.length > 0 && (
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
