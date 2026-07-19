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
        subtitle="The résumé stack behind production SaaS, payroll, CRM, ERP, automation, and cross-platform delivery. Select any logo to visit its official site."
        icon="mdi:code-braces"
      />

      <div className="border-y border-orbit-line py-7">
        <p className="mb-5 font-mono text-xs uppercase tracking-[0.16em] text-stellar-cyan">Primary platform stack</p>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {resume.skills.core.map((skill) => (
            <li key={skill.name}>
              <motion.a
                href={skill.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit the official ${skill.name} site`}
                className="group flex h-full min-h-24 flex-col items-center justify-center gap-3 rounded-lg border border-orbit-line bg-deep-space/45 p-4 text-center text-nebula-mist transition-colors hover:border-stellar-cyan hover:text-starlight"
                whileHover={{ y: -6, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 320, damping: 22 }}
              >
                <Icon icon={skill.icon} className="text-3xl text-uv-nebula transition-colors group-hover:text-stellar-cyan" aria-hidden="true" />
                <span className="font-display text-sm font-semibold">{skill.name}</span>
              </motion.a>
            </li>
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
              <Icon icon="mdi:chevron-down" className="text-xl text-nebula-mist transition-transform duration-300 group-open:rotate-180" aria-hidden="true" />
            </summary>
            <ul className="mt-4 flex flex-wrap gap-2 pl-0 sm:pl-8">
              {group.items.map((skill) => (
                <li key={skill.name}>
                  <motion.a
                    href={skill.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit the official ${skill.name} site`}
                    className="flex items-center gap-2 rounded-md border border-orbit-line px-2.5 py-1.5 font-mono text-xs text-nebula-mist transition-colors hover:border-uv-nebula hover:text-starlight"
                    whileHover={{ y: -3 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    <Icon icon={skill.icon} className="text-base text-stellar-cyan" aria-hidden="true" />
                    {skill.name}
                    <Icon icon="mdi:open-in-new" className="text-[0.65rem] opacity-45" aria-hidden="true" />
                  </motion.a>
                </li>
              ))}
            </ul>
          </details>
        ))}
      </div>
    </section>
  );
}
