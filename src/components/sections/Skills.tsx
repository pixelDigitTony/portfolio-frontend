import { Icon } from '@iconify/react';
import { motion } from 'motion/react';
import SectionHeading from '@/components/ui/SectionHeading';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { resume } from '@/data/resume';

export default function Skills() {
  const ref = useScrollAnimation<HTMLElement>();

  return (
    <section id="skills" className="section-container" ref={ref}>
      <SectionHeading
        label="Systems and tools"
        title="Technical Expertise"
        subtitle="A focused production stack, supported by the broader tools I have used across delivery, testing, data, and cross-platform work."
        icon="mdi:code-braces"
      />

      <div className="border-y border-orbit-line py-6">
        <p className="mb-4 font-mono text-xs uppercase text-stellar-cyan">Core production stack</p>
        <ul className="flex flex-wrap gap-x-5 gap-y-3">
          {resume.skills.core.map((skill) => (
            <motion.li
              key={skill}
              className="font-display text-lg font-semibold text-starlight"
              whileHover={{ y: -3, color: '#35d6e8' }}
            >
              {skill}
            </motion.li>
          ))}
        </ul>
      </div>

      <div className="mt-8 grid gap-x-8 border-b border-orbit-line md:grid-cols-2">
        {resume.skills.groups.map((group) => (
          <details key={group.label} className="group border-t border-orbit-line py-5" open={group.label === 'Backend & APIs'}>
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 overflow-hidden text-starlight">
              <span className="flex min-w-0 items-center gap-3 font-semibold">
                <Icon icon={group.icon} className="text-xl text-uv-nebula" aria-hidden="true" />
                {group.label}
              </span>
              <Icon icon="mdi:chevron-down" className="text-xl text-nebula-mist transition group-open:rotate-180" aria-hidden="true" />
            </summary>
            <ul className="mt-4 flex flex-wrap gap-2 pl-8">
              {group.items.map((item) => (
                <motion.li
                  key={item}
                  className="rounded-sm border border-orbit-line px-2.5 py-1 font-mono text-xs text-nebula-mist"
                  whileHover={{ y: -2, borderColor: '#a875ff', color: '#f4f5f8' }}
                >
                  {item}
                </motion.li>
              ))}
            </ul>
          </details>
        ))}
      </div>
    </section>
  );
}
