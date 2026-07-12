import { useState } from 'react';
import { Icon } from '@iconify/react';
import { AnimatePresence, motion } from 'motion/react';
import ProjectCard from './ProjectCard';
import type { Project } from '@/types';

interface ProjectCarouselProps {
  projects: Project[];
}

export default function ProjectCarousel({ projects }: ProjectCarouselProps) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const total = projects.length;
  const project = projects[index];

  if (!project) return null;

  const goTo = (next: number) => {
    setDirection(next > index ? 1 : -1);
    setIndex((next + total) % total);
  };

  return (
    <div aria-roledescription="carousel" aria-label="Personal projects">
      <div aria-live="polite" className="overflow-hidden">
        <AnimatePresence mode="wait" initial={false} custom={direction}>
          <motion.div
            key={project._id}
            custom={direction}
            initial={{ opacity: 0, x: direction * 56 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -56 }}
          >
            <ProjectCard project={project} highlighted />
          </motion.div>
        </AnimatePresence>
      </div>

      {total > 1 && (
        <div className="mt-6 flex items-center justify-between border-t border-orbit-line pt-5">
          <p className="font-mono text-xs text-nebula-mist">{index + 1} / {total}</p>
          <div className="flex items-center gap-2">
            <motion.button whileHover={{ x: -3 }} whileTap={{ scale: 0.9 }} type="button" onClick={() => goTo(index - 1)} className="icon-button" aria-label="Previous personal project">
              <Icon icon="mdi:arrow-left" />
            </motion.button>
            <motion.button whileHover={{ x: 3 }} whileTap={{ scale: 0.9 }} type="button" onClick={() => goTo(index + 1)} className="icon-button" aria-label="Next personal project">
              <Icon icon="mdi:arrow-right" />
            </motion.button>
          </div>
        </div>
      )}
    </div>
  );
}
