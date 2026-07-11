import { Icon } from '@iconify/react';

interface SectionHeadingProps {
  label: string;
  title: string;
  subtitle?: string;
  icon?: string;
  align?: 'left' | 'center';
}

export default function SectionHeading({
  label,
  title,
  subtitle,
  icon = 'mdi:orbit',
  align = 'left',
}: SectionHeadingProps) {
  return (
    <div className={`mb-10 ${align === 'center' ? 'text-center' : ''}`}>
      <div className="mb-3 inline-flex items-center gap-2 font-mono text-xs uppercase text-stellar-cyan">
        <Icon icon={icon} className="text-base text-uv-nebula" aria-hidden="true" />
        {label}
      </div>
      <h2 className="font-display text-3xl font-bold text-starlight md:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-3 max-w-2xl leading-relaxed text-nebula-mist ${align === 'center' ? 'mx-auto' : ''}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
