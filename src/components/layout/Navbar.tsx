import { useEffect, useState } from 'react';
import { Icon } from '@iconify/react';
import { AnimatePresence, motion } from 'motion/react';
import { resume } from '@/data/resume';

const navLinks = [
  { href: '#work-projects', id: 'work-projects', label: 'Work' },
  { href: '#experience', id: 'experience', label: 'Experience' },
  { href: '#skills', id: 'skills', label: 'Expertise' },
  { href: '#personal-projects', id: 'personal-projects', label: 'Personal' },
  { href: '#contact', id: 'contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    const sections = navLinks
      .map((link) => document.getElementById(link.id))
      .filter((section): section is HTMLElement => Boolean(section));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: '-25% 0px -60%', threshold: [0.05, 0.25, 0.5] }
    );

    window.addEventListener('scroll', onScroll, { passive: true });
    sections.forEach((section) => observer.observe(section));
    onScroll();

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <motion.header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        scrolled
          ? 'border-orbit-line bg-void-black/90 backdrop-blur-md'
          : 'border-transparent bg-void-black/20'
      }`}
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.7 }}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 md:px-8">
        <motion.a whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} href="#hero" className="font-display text-lg font-bold text-starlight" aria-label={`${resume.name}, home`}>
          AJ<span className="text-uv-nebula">.</span>Uy
        </motion.a>

        <ul className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <motion.a
                href={link.href}
                whileHover={{ y: -2 }}
                className={`border-b py-2 text-sm transition-colors ${
                  active === link.id
                    ? 'border-stellar-cyan text-starlight'
                    : 'border-transparent text-nebula-mist hover:text-starlight'
                }`}
              >
                {link.label}
              </motion.a>
            </li>
          ))}
          <li>
            <motion.a
              href={resume.resumeUrl}
              download
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.96 }}
              className="inline-flex items-center gap-2 rounded-md bg-uv-nebula px-3 py-2 text-xs font-semibold text-void-black transition hover:bg-stellar-cyan"
            >
              <Icon icon="mdi:download" aria-hidden="true" />
              Resume
            </motion.a>
          </li>
        </ul>

        <motion.button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-md border border-orbit-line text-starlight md:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={open}
          whileTap={{ scale: 0.9 }}
        >
          <Icon icon={open ? 'mdi:close' : 'mdi:menu'} className="text-xl" />
        </motion.button>
      </nav>

      <AnimatePresence>
        {open && (
        <motion.div
          className="overflow-hidden border-t border-orbit-line bg-deep-space px-6 py-4 md:hidden"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
        >
          <ul className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="block py-2.5 text-nebula-mist hover:text-stellar-cyan"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                href={resume.resumeUrl}
                download
                className="inline-flex items-center gap-2 text-stellar-cyan"
                onClick={() => setOpen(false)}
              >
                <Icon icon="mdi:download" /> Download Resume
              </a>
            </li>
          </ul>
        </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
