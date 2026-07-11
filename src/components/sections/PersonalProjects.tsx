import SectionHeading from '@/components/ui/SectionHeading';
import ProjectCarousel from '@/components/projects/ProjectCarousel';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import type { Project } from '@/types';

interface PersonalProjectsProps {
  projects: Project[];
}

export default function PersonalProjects({ projects }: PersonalProjectsProps) {
  const ref = useScrollAnimation<HTMLElement>();
  if (!projects.length) return null;

  return (
    <section id="personal-projects" className="section-container" ref={ref}>
      <SectionHeading
        label="Independent builds"
        title="Personal Projects"
        subtitle="Products and experiments where I own both the technical direction and the final experience."
        icon="mdi:source-branch"
      />
      <ProjectCarousel projects={projects} />
    </section>
  );
}
