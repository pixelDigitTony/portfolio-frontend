import { Icon } from '@iconify/react';
import SectionHeading from '@/components/ui/SectionHeading';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { resume } from '@/data/resume';

export default function About() {
  const ref = useScrollAnimation<HTMLElement>();

  return (
    <section id="about" className="section-container" ref={ref}>
      <SectionHeading
        label="About"
        title="Mission Brief"
        subtitle="Translating business needs into reliable, production-ready software."
        icon="mdi:account-star"
      />
      <div className="mx-auto max-w-3xl rounded-2xl border border-orbit-line bg-deep-space/80 p-8 backdrop-blur-sm">
        <div className="mb-6 flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-full border border-uv-nebula/40 bg-gradient-to-br from-event-horizon to-singularity font-display text-lg font-bold text-starlight">
            AJ
          </div>
          <div>
            <h3 className="font-display text-xl font-semibold">{resume.name}</h3>
            <p className="text-sm text-stellar-cyan">{resume.title}</p>
          </div>
        </div>
        <p className="leading-relaxed text-nebula-mist">{resume.summary}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          {[
            { icon: 'mdi:phone', label: resume.phone },
            { icon: 'mdi:email', label: resume.email },
            { icon: 'mdi:map-marker', label: resume.location },
          ].map((item) => (
            <span
              key={item.label}
              className="inline-flex items-center gap-2 rounded-lg border border-orbit-line px-3 py-1.5 text-sm text-nebula-mist"
            >
              <Icon icon={item.icon} className="text-uv-nebula" aria-hidden="true" />
              {item.label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
