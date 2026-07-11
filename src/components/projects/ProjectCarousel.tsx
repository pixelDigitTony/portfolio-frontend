import { useState } from 'react';
import { Icon } from '@iconify/react';
import ProjectCard from './ProjectCard';
import type { Project } from '@/types';

interface ProjectCarouselProps {
  projects: Project[];
}

export default function ProjectCarousel({ projects }: ProjectCarouselProps) {
  const [index, setIndex] = useState(0);
  const total = projects.length;
  const project = projects[index];

  if (!project) return null;

  const goTo = (next: number) => setIndex((next + total) % total);

  return (
    <div aria-roledescription="carousel" aria-label="Personal projects">
      <div aria-live="polite">
        <ProjectCard project={project} highlighted />
      </div>

      {total > 1 && (
        <div className="mt-6 flex items-center justify-between border-t border-orbit-line pt-5">
          <p className="font-mono text-xs text-nebula-mist">{index + 1} / {total}</p>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => goTo(index - 1)} className="icon-button" aria-label="Previous personal project">
              <Icon icon="mdi:arrow-left" />
            </button>
            <button type="button" onClick={() => goTo(index + 1)} className="icon-button" aria-label="Next personal project">
              <Icon icon="mdi:arrow-right" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
