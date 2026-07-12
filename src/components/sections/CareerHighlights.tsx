import { Icon } from '@iconify/react';
import { motion } from 'motion/react';
import { resume } from '@/data/resume';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

export default function CareerHighlights() {
  const ref = useScrollAnimation<HTMLElement>({ y: 20 });

  return (
    <section id="profile" className="border-b border-orbit-line bg-deep-space/55" ref={ref}>
      <div className="section-container grid gap-10 md:grid-cols-[1.1fr_1fr] md:items-start">
        <div>
          <p className="mb-3 font-mono text-xs uppercase text-stellar-cyan">Profile</p>
          <h2 className="font-display text-3xl font-bold text-starlight">Engineering outcomes, not feature output.</h2>
          <p className="mt-5 max-w-2xl leading-relaxed text-nebula-mist">{resume.summary}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {resume.productDomains.map((domain) => (
              <span key={domain} className="rounded-md border border-orbit-line px-3 py-1.5 text-sm text-starlight">
                {domain}
              </span>
            ))}
          </div>
        </div>
        <div className="divide-y divide-orbit-line border-y border-orbit-line">
          {resume.careerHighlights.map((item) => (
            <motion.div
              key={item.label}
              className="grid grid-cols-[7rem_1fr] gap-4 py-5"
              whileHover={{ x: 8 }}
            >
              <p className="font-display text-xl font-bold text-uv-nebula">{item.value}</p>
              <div>
                <p className="font-semibold text-starlight">{item.label}</p>
                <p className="mt-1 text-sm text-nebula-mist">{item.detail}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      <Icon icon="mdi:orbit" className="sr-only" />
    </section>
  );
}
