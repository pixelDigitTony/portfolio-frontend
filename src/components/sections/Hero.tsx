import { lazy, Suspense, useEffect } from 'react';
import { Icon } from '@iconify/react';
import { animate } from 'animejs';
import { resume } from '@/data/resume';

const SpaceBackground = lazy(() => import('@/components/three/SpaceBackground'));

export default function Hero() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    animate('.hero-reveal', {
      opacity: [0, 1],
      translateY: [24, 0],
      delay: (_element: unknown, index: number) => index * 110,
      duration: 900,
      ease: 'outExpo',
    });
  }, []);

  return (
    <section id="hero" className="relative flex min-h-[82vh] items-center overflow-hidden border-b border-orbit-line pt-24">
      <Suspense fallback={null}>
        <SpaceBackground />
      </Suspense>
      <div className="hero-vignette pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />

      <div className="section-container relative z-10 py-16 md:py-24">
        <div className="max-w-4xl">
          <p className="hero-reveal mb-5 flex items-center gap-2 font-mono text-xs uppercase text-stellar-cyan motion-safe:opacity-0">
            <Icon icon="mdi:map-marker" aria-hidden="true" />
            {resume.location}
          </p>
          <h1 className="hero-reveal max-w-4xl font-display text-5xl font-bold leading-[1.05] text-starlight motion-safe:opacity-0 md:text-7xl">
            {resume.name}
          </h1>
          <p className="hero-reveal mt-5 text-xl font-medium text-uv-nebula motion-safe:opacity-0 md:text-2xl">
            {resume.title}
          </p>
          <p className="hero-reveal mt-3 max-w-2xl text-lg leading-relaxed text-nebula-mist motion-safe:opacity-0">
            {resume.specialty}. Building reliable products from architecture through production iteration.
          </p>
          <div className="hero-reveal mt-8 flex flex-wrap gap-3 motion-safe:opacity-0">
            <a href="#work-projects" className="inline-flex items-center gap-2 rounded-md bg-uv-nebula px-5 py-3 font-semibold text-void-black transition hover:bg-stellar-cyan">
              <Icon icon="mdi:arrow-down-right" aria-hidden="true" />
              View Selected Work
            </a>
            <a href={resume.resumeUrl} download className="inline-flex items-center gap-2 rounded-md border border-orbit-line bg-deep-space/70 px-5 py-3 font-medium text-starlight transition hover:border-stellar-cyan hover:text-stellar-cyan">
              <Icon icon="mdi:file-download-outline" aria-hidden="true" />
              Download Resume
            </a>
          </div>
          <div className="hero-reveal mt-7 flex items-center gap-4 motion-safe:opacity-0">
            <a href={resume.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="text-nebula-mist transition hover:text-stellar-cyan">
              <Icon icon="mdi:linkedin" className="text-2xl" />
            </a>
            <a href={resume.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="text-nebula-mist transition hover:text-stellar-cyan">
              <Icon icon="mdi:github" className="text-2xl" />
            </a>
            <a href={`mailto:${resume.email}`} className="text-sm text-nebula-mist transition hover:text-starlight">
              {resume.email}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
