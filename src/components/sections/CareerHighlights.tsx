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
          <h2 className="font-display text-3xl font-bold text-starlight">Measured outcomes, built for production scale.</h2>
          <p className="mt-5 max-w-2xl leading-relaxed text-nebula-mist">{resume.summary}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {resume.productDomains.map((domain) => (
              <span key={domain} className="rounded-md border border-orbit-line px-3 py-1.5 text-sm text-starlight">
                {domain}
              </span>
            ))}
          </div>
        </div>
        <div className="grid border border-orbit-line sm:grid-cols-2">
          {resume.careerHighlights.map((item) => (
            <motion.div
              key={item.label}
              className="border-b border-orbit-line p-5 sm:[&:nth-child(odd)]:border-r sm:[&:nth-last-child(-n+2)]:border-b-0"
              whileHover={{ y: -4, backgroundColor: 'rgba(26, 29, 39, 0.45)' }}
            >
              <p className="font-display text-2xl font-bold text-uv-nebula">{item.value}</p>
              <p className="mt-2 font-semibold text-starlight">{item.label}</p>
              <p className="mt-1 text-sm leading-relaxed text-nebula-mist">{item.detail}</p>
            </motion.div>
          ))}
        </div>
      </div>
      <Icon icon="mdi:orbit" className="sr-only" />
    </section>
  );
}
