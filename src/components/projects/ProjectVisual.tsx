import { Icon } from '@iconify/react';
import { motion } from 'motion/react';
import type { Project } from '@/types';

interface ProjectVisualProps {
  project: Project;
}

export default function ProjectVisual({ project }: ProjectVisualProps) {
  if (project.imageUrl) {
    return (
      <div className="flex min-h-64 items-center justify-center overflow-hidden bg-void-black/60">
        <motion.img
          src={project.imageUrl}
          alt={`${project.title} project preview`}
          className="h-full min-h-64 w-full object-contain"
          loading="lazy"
          whileHover={{ scale: 1.025 }}
          transition={{ duration: 0.45 }}
        />
      </div>
    );
  }

  const nodes = project.architecture.length
    ? project.architecture.slice(0, 4)
    : project.technologies.slice(0, 4);

  return (
    <div className="project-visual relative flex min-h-64 flex-col justify-between overflow-hidden border border-orbit-line bg-deep-space p-6" aria-label={`${project.title} conceptual system map`}>
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs uppercase text-stellar-cyan">Conceptual system map</span>
        <Icon icon={project.category === 'work' ? 'mdi:vector-polyline' : 'mdi:source-branch'} className="text-xl text-uv-nebula" aria-hidden="true" />
      </div>
      <div className="relative grid grid-cols-2 gap-3 py-8">
        <span className="pointer-events-none absolute inset-x-10 top-1/2 h-px bg-gradient-to-r from-transparent via-uv-nebula/70 to-transparent" aria-hidden="true" />
        {nodes.map((node, index) => (
          <div key={node} className={`relative z-10 border border-orbit-line bg-void-black/90 px-3 py-3 text-center font-mono text-xs text-starlight ${index % 3 === 0 ? 'border-stellar-cyan/50' : ''}`}>
            {node}
          </div>
        ))}
      </div>
      <p className="text-xs leading-relaxed text-nebula-mist">
        {project.confidentiality === 'public'
          ? 'Architecture overview from this public project.'
          : 'Anonymized representation. Client and production details remain confidential.'}
      </p>
    </div>
  );
}
