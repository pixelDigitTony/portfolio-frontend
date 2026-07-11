import { Icon } from '@iconify/react';
import SectionHeading from '@/components/ui/SectionHeading';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { resume } from '@/data/resume';

export default function Education() {
  const ref = useScrollAnimation<HTMLElement>();

  return (
    <section id="education" className="section-container" ref={ref}>
      <SectionHeading label="Foundation" title="Education & Languages" icon="mdi:school-outline" />
      <div className="grid border-y border-orbit-line md:grid-cols-2 md:divide-x md:divide-orbit-line">
        <div className="py-7 md:pr-8">
          <Icon icon="mdi:school-outline" className="mb-4 text-2xl text-uv-nebula" aria-hidden="true" />
          <h3 className="font-display text-xl font-semibold text-starlight">{resume.education.degree}</h3>
          <p className="mt-2 text-stellar-cyan">{resume.education.school}</p>
          <p className="mt-1 text-sm text-nebula-mist">{resume.education.location} · {resume.education.classYear}</p>
        </div>
        <div className="border-t border-orbit-line py-7 md:border-t-0 md:pl-8">
          <Icon icon="mdi:translate" className="mb-4 text-2xl text-uv-nebula" aria-hidden="true" />
          <h3 className="font-display text-xl font-semibold text-starlight">Languages</h3>
          <p className="mt-3 text-nebula-mist">{resume.languages.join(' · ')}</p>
        </div>
      </div>
    </section>
  );
}
