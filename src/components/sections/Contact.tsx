import { Icon } from '@iconify/react';
import { motion } from 'motion/react';
import SectionHeading from '@/components/ui/SectionHeading';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { resume } from '@/data/resume';

const links = [
  { icon: 'mdi:email-outline', label: 'Email', href: `mailto:${resume.email}`, text: resume.email },
  { icon: 'mdi:phone-outline', label: 'Phone', href: resume.phoneHref, text: resume.phone },
  { icon: 'mdi:linkedin', label: 'LinkedIn', href: resume.linkedin, text: 'averageanthonym' },
  { icon: 'mdi:github', label: 'GitHub', href: resume.github, text: 'pixelDigitTony' },
];

export default function Contact() {
  const ref = useScrollAnimation<HTMLElement>();

  return (
    <section id="contact" className="section-container" ref={ref}>
      <SectionHeading
        label="Open channel"
        title="Let’s Build Something Useful"
        subtitle="Available for senior full-stack roles, product engineering work, and consulting engagements."
        icon="mdi:satellite-uplink"
      />
      <div className="grid gap-x-8 border-y border-orbit-line sm:grid-cols-2">
        {links.map((link) => (
          <motion.a
            key={link.label}
            href={link.href}
            target={link.href.startsWith('http') ? '_blank' : undefined}
            rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
            className="group flex min-w-0 items-center gap-4 border-b border-orbit-line py-5 transition last:border-b-0 sm:[&:nth-last-child(-n+2)]:border-b-0"
            whileHover={{ x: 7 }}
            whileTap={{ scale: 0.99 }}
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-orbit-line text-uv-nebula transition group-hover:border-stellar-cyan group-hover:text-stellar-cyan">
              <Icon icon={link.icon} className="text-xl" aria-hidden="true" />
            </span>
            <span className="min-w-0">
              <span className="block font-mono text-xs uppercase text-nebula-mist">{link.label}</span>
              <span className="block truncate font-medium text-starlight group-hover:text-stellar-cyan">{link.text}</span>
            </span>
          </motion.a>
        ))}
      </div>
      <motion.a whileHover={{ y: -3 }} whileTap={{ scale: 0.97 }} href={resume.resumeUrl} download className="mt-7 inline-flex items-center gap-2 rounded-md bg-uv-nebula px-5 py-3 font-semibold text-void-black transition-colors hover:bg-stellar-cyan">
        <Icon icon="mdi:file-download-outline" aria-hidden="true" /> Download Resume
      </motion.a>
    </section>
  );
}
