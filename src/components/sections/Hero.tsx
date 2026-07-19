import { lazy, Suspense } from 'react';
import { Icon } from '@iconify/react';
import { motion } from 'motion/react';
import CockpitPortrait from '@/components/sections/CockpitPortrait';
import { resume } from '@/data/resume';

const SpaceBackground = lazy(() => import('@/components/three/SpaceBackground'));

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.12 } },
};

const item = {
  hidden: { y: 24 },
  visible: { y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const } },
};

export default function Hero() {
  return (
    <section id="hero" className="relative isolate flex min-h-screen items-center overflow-hidden border-b border-orbit-line pt-20">
      <Suspense fallback={null}>
        <SpaceBackground />
      </Suspense>
      <div className="hero-vignette pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />

      <div className="section-container relative z-10 grid items-center gap-12 py-14 md:grid-cols-[1.16fr_0.84fr] md:gap-10 md:py-20">
        <motion.div variants={container} initial="hidden" animate="visible" className="min-w-0 max-w-[calc(100vw-3rem)] md:max-w-none">
          <motion.p variants={item} className="mb-5 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-stellar-cyan">
            <Icon icon="mdi:map-marker" aria-hidden="true" />
            {resume.location}
          </motion.p>
          <motion.h1 variants={item} className="max-w-3xl font-display text-4xl font-bold leading-[1.03] text-starlight sm:text-5xl md:text-6xl lg:text-7xl">
            {resume.name}
          </motion.h1>
          <motion.p variants={item} className="mt-5 text-xl font-medium text-uv-nebula md:text-2xl">
            {resume.title}
          </motion.p>
          <motion.p variants={item} className="mt-4 max-w-2xl text-base leading-relaxed text-nebula-mist sm:text-lg">
            Building and modernizing business-critical {resume.specialty}, with ownership from architecture and performance optimization through production delivery.
          </motion.p>
          <motion.div variants={item} className="mt-6 flex flex-wrap gap-2 font-mono text-[0.68rem] uppercase tracking-wider text-starlight">
            <span className="rounded-full border border-orbit-line bg-deep-space/70 px-3 py-1.5">4+ years</span>
            <span className="rounded-full border border-orbit-line bg-deep-space/70 px-3 py-1.5">Up to 12k employee records</span>
            <span className="rounded-full border border-orbit-line bg-deep-space/70 px-3 py-1.5">End-to-end delivery</span>
          </motion.div>
          <motion.div variants={item} className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap">
            <motion.a whileHover={{ y: -4 }} whileTap={{ scale: 0.97 }} transition={{ type: 'spring', stiffness: 360, damping: 22 }} href="#work-projects" className="inline-flex items-center gap-2 rounded-md bg-uv-nebula px-5 py-3 font-semibold text-void-black transition-colors hover:bg-stellar-cyan">
              <Icon icon="mdi:arrow-down-right" aria-hidden="true" />
              View Selected Work
            </motion.a>
            <motion.a whileHover={{ y: -4 }} whileTap={{ scale: 0.97 }} transition={{ type: 'spring', stiffness: 360, damping: 22 }} href={resume.resumeUrl} download className="inline-flex items-center gap-2 rounded-md border border-orbit-line bg-deep-space/70 px-5 py-3 font-medium text-starlight transition-colors hover:border-stellar-cyan hover:text-stellar-cyan">
              <Icon icon="mdi:file-download-outline" aria-hidden="true" />
              Download Resume
            </motion.a>
          </motion.div>
          <motion.div variants={item} className="mt-7 flex min-w-0 flex-wrap items-center gap-4">
            <motion.a whileHover={{ y: -3, scale: 1.1 }} href={resume.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="text-nebula-mist transition-colors hover:text-stellar-cyan">
              <Icon icon="mdi:linkedin" className="text-2xl" />
            </motion.a>
            <motion.a whileHover={{ y: -3, scale: 1.1 }} href={resume.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="text-nebula-mist transition-colors hover:text-stellar-cyan">
              <Icon icon="mdi:github" className="text-2xl" />
            </motion.a>
            <motion.a whileHover={{ x: 3 }} href={`mailto:${resume.email}`} className="break-all text-sm text-nebula-mist transition-colors hover:text-starlight">
              {resume.email}
            </motion.a>
          </motion.div>
        </motion.div>

        <CockpitPortrait />
      </div>
    </section>
  );
}
