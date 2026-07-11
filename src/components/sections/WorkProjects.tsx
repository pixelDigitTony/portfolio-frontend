import SectionHeading from '@/components/ui/SectionHeading';
import ProjectCard from '@/components/projects/ProjectCard';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import type { Project } from '@/types';

interface WorkProjectsProps {
  projects: Project[];
}

export default function WorkProjects({ projects }: WorkProjectsProps) {
  const ref = useScrollAnimation<HTMLElement>();
  const featured = projects.filter((project) => project.featured);
  const supporting = projects.filter((project) => !project.featured);

  return (
    <section id="work-projects" className="section-container" ref={ref}>
      <SectionHeading
        label="Mission archive"
        title="Selected Work"
        subtitle="Production systems presented as anonymized case studies, focused on ownership, decisions, and operational outcomes."
        icon="mdi:briefcase-outline"
      />

      <div className="space-y-8">
        {featured.map((project) => (
          <ProjectCard key={project._id} project={project} highlighted />
        ))}
      </div>

      {supporting.length > 0 && (
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {supporting.map((project) => (
            <ProjectCard key={project._id} project={project} />
          ))}
        </div>
      )}
    </section>
  );
}
