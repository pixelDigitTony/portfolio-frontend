import { useEffect, useRef } from 'react';
import { animate, inView } from 'motion';

interface ScrollAnimationOptions {
  delay?: number;
  threshold?: number;
  y?: number;
  duration?: number;
}

export function useScrollAnimation<T extends HTMLElement>(
  options: ScrollAnimationOptions = {}
) {
  const ref = useRef<T>(null);
  const { delay = 0, threshold = 0.15, y = 40, duration = 900 } = options;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.style.opacity = '1';
      el.style.transform = 'none';
      return;
    }

    el.style.transform = `translateY(${y}px)`;

    const stop = inView(
      el,
      () => {
        animate(
          el,
          { transform: [`translateY(${y}px)`, 'translateY(0px)'] },
          {
            duration: duration / 1000,
            delay: delay / 1000,
            ease: [0.22, 1, 0.36, 1],
          }
        );
      },
      { amount: threshold }
    );

    return stop;
  }, [delay, threshold, y, duration]);

  return ref;
}

