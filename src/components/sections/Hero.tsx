import { lazy, Suspense } from 'react';
import { Icon } from '@iconify/react';
import { motion, useScroll, useTransform } from 'motion/react';
import { resume } from '@/data/resume';
import portrait from '@/assets/anthony-uy-portrait.jpg';

const SpaceBackground = lazy(() => import('@/components/three/SpaceBackground'));

export default function Hero() {
  const { scrollY } = useScroll();
  const portraitY = useTransform(scrollY, [0, 700], [0, 64]);
  const portraitScale = useTransform(scrollY, [0, 700], [1, 1.06]);

  const container = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1, delayChildren: 0.12 } },
  };
  const item = {
    hidden: { y: 24 },
    visible: { y: 0 },
  };

  return (
    <section id="hero" className="relative flex min-h-[82vh] items-center overflow-hidden border-b border-orbit-line pt-24">
      <Suspense fallback={null}>
        <SpaceBackground />
      </Suspense>
      <motion.div
        className="absolute inset-y-0 right-0 -z-10 w-full overflow-hidden md:w-[48%]"
        initial={{ x: 60 }}
        animate={{ x: 0 }}
        transition={{ duration: 1.1, delay: 0.15 }}
        style={{ y: portraitY, scale: portraitScale }}
      >
        <img
          src={portrait}
          alt="Anthony Joshua Uy"
          className="h-full w-full object-cover object-center opacity-45 md:opacity-85"
          fetchPriority="high"
        />
      </motion.div>
      <div className="hero-vignette pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />

      <div className="section-container relative z-10 py-16 md:py-24">
        <motion.div
          className="min-w-0 max-w-4xl md:max-w-[64%]"
          variants={container}
          initial="hidden"
          animate="visible"
        >
          <motion.p variants={item} className="mb-5 flex items-center gap-2 font-mono text-xs uppercase text-stellar-cyan">
            <Icon icon="mdi:map-marker" aria-hidden="true" />
            {resume.location}
          </motion.p>
          <motion.h1 variants={item} className="max-w-4xl font-display text-4xl font-bold leading-[1.05] text-starlight sm:text-5xl md:text-7xl">
            {resume.name}
          </motion.h1>
          <motion.p variants={item} className="mt-5 text-xl font-medium text-uv-nebula md:text-2xl">
            {resume.title}
          </motion.p>
          <motion.p variants={item} className="mt-3 max-w-2xl text-lg leading-relaxed text-nebula-mist">
            {resume.specialty}. Building reliable products from architecture through production iteration.
          </motion.p>
          <motion.div variants={item} className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap">
            <motion.a whileHover={{ y: -3 }} whileTap={{ scale: 0.97 }} href="#work-projects" className="inline-flex items-center gap-2 rounded-md bg-uv-nebula px-5 py-3 font-semibold text-void-black transition-colors hover:bg-stellar-cyan">
              <Icon icon="mdi:arrow-down-right" aria-hidden="true" />
              View Selected Work
            </motion.a>
            <motion.a whileHover={{ y: -3 }} whileTap={{ scale: 0.97 }} href={resume.resumeUrl} download className="inline-flex items-center gap-2 rounded-md border border-orbit-line bg-deep-space/70 px-5 py-3 font-medium text-starlight transition-colors hover:border-stellar-cyan hover:text-stellar-cyan">
              <Icon icon="mdi:file-download-outline" aria-hidden="true" />
              Download Resume
            </motion.a>
          </motion.div>
          <motion.div variants={item} className="mt-7 flex min-w-0 flex-wrap items-center gap-4">
            <motion.a whileHover={{ y: -3, scale: 1.08 }} href={resume.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="text-nebula-mist transition-colors hover:text-stellar-cyan">
              <Icon icon="mdi:linkedin" className="text-2xl" />
            </motion.a>
            <motion.a whileHover={{ y: -3, scale: 1.08 }} href={resume.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="text-nebula-mist transition-colors hover:text-stellar-cyan">
              <Icon icon="mdi:github" className="text-2xl" />
            </motion.a>
            <motion.a whileHover={{ x: 3 }} href={`mailto:${resume.email}`} className="break-all text-sm text-nebula-mist transition-colors hover:text-starlight">
              {resume.email}
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
