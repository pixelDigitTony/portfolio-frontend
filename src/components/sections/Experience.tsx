import { Icon } from '@iconify/react';
import { motion } from 'motion/react';
import SectionHeading from '@/components/ui/SectionHeading';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { resume } from '@/data/resume';

export default function Experience() {
  const ref = useScrollAnimation<HTMLElement>();

  return (
    <section id="experience" className="section-container" ref={ref}>
      <SectionHeading
        label="Flight log"
        title="Experience"
        subtitle="A progression from maintaining operational systems to owning multi-tenant product architecture and delivery."
        icon="mdi:timeline-clock-outline"
      />

      <div className="border-t border-orbit-line">
        {resume.experience.map((job) => (
          <motion.article
            key={job.company}
            className="grid gap-5 border-b border-orbit-line py-8 md:grid-cols-[14rem_1fr]"
            whileHover={{ x: 6, backgroundColor: 'rgba(26, 29, 39, 0.34)' }}
          >
            <div>
              <p className="font-mono text-xs text-stellar-cyan">{job.period}</p>
              <p className="mt-2 text-sm text-nebula-mist">{job.location}</p>
            </div>
            <div>
              <h3 className="font-display text-xl font-semibold text-starlight">{job.role}</h3>
              <p className="mt-1 text-sm font-medium text-uv-nebula">{job.company}</p>
              <ul className="mt-5 space-y-3">
                {job.highlights.slice(0, 3).map((item) => (
                  <li key={item} className="flex max-w-3xl gap-3 text-sm leading-relaxed text-nebula-mist">
                    <Icon icon="mdi:arrow-right" className="mt-0.5 shrink-0 text-solar-flare" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
              {job.highlights.length > 3 && (
                <details className="mt-4 text-sm">
                  <summary className="cursor-pointer text-stellar-cyan">Additional contribution</summary>
                  <p className="mt-3 max-w-3xl leading-relaxed text-nebula-mist">{job.highlights[3]}</p>
                </details>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
