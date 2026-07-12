import { Icon } from '@iconify/react';
import { motion } from 'motion/react';
import ProjectVisual from './ProjectVisual';
import type { Project } from '@/types';

interface ProjectCardProps {
  project: Project;
  highlighted?: boolean;
}

const confidentialityLabels = {
  public: 'Public project',
  redacted: 'Redacted case study',
  private: 'Confidential system',
};

export default function ProjectCard({ project, highlighted = false }: ProjectCardProps) {
  return (
    <motion.article
      className={`overflow-hidden border border-orbit-line bg-deep-space/75 ${highlighted ? 'lg:grid lg:grid-cols-[0.9fr_1.1fr]' : ''}`}
      whileHover={{ y: -5, borderColor: 'rgba(168, 117, 255, 0.62)' }}
      transition={{ duration: 0.3 }}
    >
      <ProjectVisual project={project} />
      <div className={highlighted ? 'p-6 md:p-8' : 'p-6'}>
        <div className="flex flex-wrap items-center gap-2">
          {highlighted && (
            <span className="rounded-sm bg-uv-nebula px-2 py-1 font-mono text-[0.65rem] font-semibold uppercase text-void-black">
              Featured
            </span>
          )}
          <span className="inline-flex items-center gap-1 font-mono text-[0.7rem] uppercase text-nebula-mist">
            <Icon icon={project.confidentiality === 'public' ? 'mdi:earth' : 'mdi:shield-lock-outline'} aria-hidden="true" />
            {confidentialityLabels[project.confidentiality]}
          </span>
        </div>

        <h3 className={`${highlighted ? 'mt-4 text-2xl' : 'mt-3 text-xl'} font-display font-semibold text-starlight`}>
          {project.title}
        </h3>
        <p className="mt-3 leading-relaxed text-nebula-mist">{project.description}</p>

        {project.role && (
          <p className="mt-4 border-l-2 border-uv-nebula pl-3 text-sm leading-relaxed text-starlight">
            <span className="font-semibold text-stellar-cyan">Role:</span> {project.role}
          </p>
        )}

        {highlighted && project.problem && project.solution && (
          <div className="mt-6 hidden gap-5 sm:grid sm:grid-cols-2">
            <div>
              <p className="font-mono text-xs uppercase text-stellar-cyan">Problem</p>
              <p className="mt-2 text-sm leading-relaxed text-nebula-mist">{project.problem}</p>
            </div>
            <div>
              <p className="font-mono text-xs uppercase text-stellar-cyan">Approach</p>
              <p className="mt-2 text-sm leading-relaxed text-nebula-mist">{project.solution}</p>
            </div>
          </div>
        )}

        {project.impact.length > 0 && (
          <div className="mt-6 hidden sm:block">
            <p className="font-mono text-xs uppercase text-solar-flare">Outcome</p>
            <ul className="mt-2 space-y-2">
              {project.impact.slice(0, highlighted ? 3 : 2).map((item) => (
                <li key={item} className="flex gap-2 text-sm leading-relaxed text-nebula-mist">
                  <Icon icon="mdi:arrow-right" className="mt-0.5 shrink-0 text-uv-nebula" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        )}

        {(project.problem || project.solution || project.impact.length > 0) && (
          <details className="mt-5 border-t border-orbit-line pt-4 text-sm sm:hidden">
            <summary className="cursor-pointer font-medium text-stellar-cyan">Read case study details</summary>
            {project.problem && <p className="mt-4 leading-relaxed text-nebula-mist"><span className="font-semibold text-starlight">Problem:</span> {project.problem}</p>}
            {project.solution && <p className="mt-3 leading-relaxed text-nebula-mist"><span className="font-semibold text-starlight">Approach:</span> {project.solution}</p>}
            {project.impact.length > 0 && (
              <ul className="mt-3 space-y-2">
                {project.impact.map((item) => <li key={item} className="flex gap-2 text-nebula-mist"><Icon icon="mdi:arrow-right" className="mt-0.5 shrink-0 text-uv-nebula" />{item}</li>)}
              </ul>
            )}
          </details>
        )}

        <ul className="mt-6 flex flex-wrap gap-x-3 gap-y-2">
          {project.technologies.map((technology) => (
            <li key={technology} className="font-mono text-xs text-stellar-cyan">
              {technology}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap items-center gap-4">
          {project.liveUrl && (
            <motion.a whileHover={{ x: 4 }} href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm font-medium text-stellar-cyan hover:underline">
              <Icon icon="mdi:open-in-new" aria-hidden="true" /> Live product
            </motion.a>
          )}
          {project.githubUrl && (
            <motion.a whileHover={{ x: 4 }} href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm font-medium text-uv-nebula hover:underline">
              <Icon icon="mdi:github" aria-hidden="true" /> Source code
            </motion.a>
          )}
          {!project.liveUrl && !project.githubUrl && (
            <span className="text-xs text-nebula-mist">Case study only · production access restricted</span>
          )}
        </div>
      </div>
    </motion.article>
  );
}
