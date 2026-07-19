import type { PointerEvent as ReactPointerEvent } from 'react';
import { Icon } from '@iconify/react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';
import cockpitPortrait from '@/assets/anthony-uy-cockpit.webp';

const spring = { stiffness: 180, damping: 24, mass: 0.7 };

export default function CockpitPortrait() {
  const reduceMotion = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const rotateX = useSpring(useTransform(pointerY, [-0.5, 0.5], [4, -4]), spring);
  const rotateY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-5, 5]), spring);

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (reduceMotion) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - bounds.left) / bounds.width - 0.5);
    pointerY.set((event.clientY - bounds.top) / bounds.height - 0.5);
  };

  const resetTilt = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <motion.aside
      className="relative mx-auto w-full min-w-0 max-w-[calc(100vw-3rem)] sm:max-w-[29rem] md:mx-0 md:justify-self-end"
      initial={{ opacity: 0, x: 50, scale: 0.96 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      transition={{ duration: 0.9, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        className="group relative overflow-hidden rounded-[2rem] border border-orbit-line bg-deep-space shadow-2xl shadow-event-horizon/20"
        onPointerMove={handlePointerMove}
        onPointerLeave={resetTilt}
        style={{
          rotateX: reduceMotion ? 0 : rotateX,
          rotateY: reduceMotion ? 0 : rotateY,
          transformPerspective: 1200,
          transformStyle: 'preserve-3d',
        }}
      >
        <img
          src={cockpitPortrait}
          alt="Anthony Joshua Uy seated in a futuristic spacecraft cockpit"
          className="aspect-[4/5] w-full object-cover object-center transition duration-700 group-hover:scale-[1.025]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-transparent" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-3 rounded-[1.45rem] border border-stellar-cyan/20" aria-hidden="true" />

        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
          <div>
            <p className="font-mono text-[0.65rem] uppercase tracking-[0.22em] text-stellar-cyan">Command profile</p>
            <p className="mt-1 font-display text-sm font-semibold text-starlight sm:text-base">Architecture → production</p>
          </div>
          <motion.span
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-stellar-cyan/40 bg-void-black/70 text-stellar-cyan backdrop-blur"
            animate={reduceMotion ? undefined : { boxShadow: ['0 0 0 0 rgba(53,214,232,0)', '0 0 0 9px rgba(53,214,232,0.10)', '0 0 0 0 rgba(53,214,232,0)'] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
            aria-hidden="true"
          >
            <Icon icon="mdi:rocket-launch-outline" className="text-xl" />
          </motion.span>
        </div>
      </motion.div>

      <motion.div
        className="absolute -left-4 top-14 hidden rounded-md border border-orbit-line bg-void-black/80 px-3 py-2 font-mono text-[0.62rem] uppercase tracking-wider text-nebula-mist backdrop-blur sm:block"
        animate={reduceMotion ? undefined : { y: [0, -6, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      >
        <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-stellar-cyan" />
        Systems online
      </motion.div>
    </motion.aside>
  );
}
