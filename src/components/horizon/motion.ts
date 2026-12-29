import { useLayoutEffect, type RefObject } from 'react';

const ease = 'cubic-bezier(.22, 1, .36, 1)';
const entryLine = .64;
const keyframes: Record<string, Keyframe[]> = {
  line: [{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }],
  left: [{ transform: 'translateX(-120px)', opacity: .22 }, { transform: 'translateX(0)', opacity: 1 }],
  right: [{ transform: 'translateX(95px)', opacity: .22 }, { transform: 'translateX(0)', opacity: 1 }],
  plate: [{ transform: 'scale(1.3)' }, { transform: 'scale(1)' }],
  rise: [{ transform: 'translateY(36px)', clipPath: 'inset(0 0 100% 0)' }, { transform: 'translateY(0)', clipPath: 'inset(0)' }],
  sheet: [{ transform: 'translateY(18%)' }, { transform: 'translateY(0)' }],
  wipe: [{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0)' }],
  down: [{ clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0)' }],
  shorten: [{ transform: 'scaleX(10)' }, { transform: 'scaleX(1)' }],
  cursor: [{ transform: 'translateX(var(--trace-distance))' }, { transform: 'translateX(0)' }],
  slip: [
    { transform: 'translate(var(--stack), 12%) rotate(-9deg)', opacity: 0, offset: 0 },
    { transform: 'translate(0, 0) rotate(0deg)', opacity: 1, offset: .45 },
    { transform: 'translate(var(--flight), -90%) rotate(-22deg) scale(.65)', opacity: .95, offset: .78 },
    { transform: 'translate(var(--flight-end), -62%) rotate(55deg) scale(.08)', opacity: 0 },
  ],
  slipLite: [
    { transform: 'translateY(10px)', opacity: 0 },
    { transform: 'translateY(0)', opacity: 1, offset: .45 },
    { transform: 'translateY(-58%) scale(.85)', opacity: 0 },
  ],
  outcome: [{ transform: 'scale(1.14)', opacity: .25 }, { transform: 'scale(1)', opacity: 1 }],
  exposure: [
    { transform: 'translate(var(--exposure-x), var(--exposure-y)) scale(.92)', opacity: .2 },
    { transform: 'translate(0, 0) scale(1)', opacity: 1 },
  ],
  film: [{ transform: 'translate(var(--film-x), var(--film-y))' }, { transform: 'translate(0, 0)' }],
  stack: [{ transform: 'translateY(var(--plane-y, 0px))' }, { transform: 'translateY(0)' }],
  stamp: [{ transform: 'translateY(-28px) rotate(-12deg) scale(1.18)', opacity: 0 }, { transform: 'translateY(0) rotate(-5deg) scale(1)', opacity: 1 }],
  lens: [{ transform: 'translate(var(--lens-x), var(--lens-y)) scale(.7)', opacity: .75 }, { transform: 'translate(0, 0) scale(1)', opacity: 1 }],
  eclipse: [{ transform: 'translate(-35%, 31%) scale(51)' }, { transform: 'translate(0, 0) scale(1)' }],
};

export function cue(name: string, start: number, end: number) {
  return { 'data-cue': name, 'data-start': start, 'data-end': end };
}

interface RunningScene {
  section: HTMLElement;
  animations: Animation[];
  end: number;
  enhanced: boolean;
  startScroll: number;
  span: number;
  entered: number;
  slowFrames: number;
  lastFrame: number;
}

export function useHorizonMotion(root: RefObject<HTMLElement>, motionOff: boolean) {
  useLayoutEffect(() => {
    const element = root.current;
    if (!element || motionOff || !('IntersectionObserver' in window) || !('animate' in Element.prototype)) return;

    const scenes = [...element.querySelectorAll<HTMLElement>('[data-scene]')];
    const settled = new Set<HTMLElement>();
    const running = new Map<HTMLElement, RunningScene>();
    const capability = window.matchMedia('(min-width: 1000px) and (pointer: fine)');
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number });
    let enhancedAllowed = capability.matches && !connection.connection?.saveData &&
      (navigator.hardwareConcurrency || 4) >= 6 && (connection.deviceMemory ?? 8) >= 4;
    let frame = 0;

    function finish(section: HTMLElement) {
      settled.add(section);
      for (const animation of running.get(section)?.animations ?? []) animation.cancel();
      running.delete(section);
      section.removeAttribute('data-playing');
    }

    function runFrame(now: number) {
      frame = 0;
      for (const state of running.values()) {
        if (!state.enhanced) continue;
        const position = Math.min(1, Math.max(0, (window.scrollY - state.startScroll) / state.span));
        const duration = state.section.id === 'payroll-case' ? state.end / .75 : state.end;
        // Let the title settle if the visitor pauses, while a deliberate scroll advances the same sequence.
        const time = Math.max(position * duration, now - state.entered);
        if (state.lastFrame && now - state.lastFrame > 33) state.slowFrames += 1;
        else state.slowFrames = 0;
        state.lastFrame = now;
        if (state.slowFrames >= 3) {
          enhancedAllowed = false;
          state.enhanced = false;
          for (const animation of state.animations) animation.play();
          continue;
        }
        if (time >= state.end) finish(state.section);
        else for (const animation of state.animations) animation.currentTime = time;
      }
      if ([...running.values()].some((state) => state.enhanced)) frame = requestAnimationFrame(runFrame);
    }

    function start(section: HTMLElement) {
      if (settled.has(section) || running.has(section)) return;

      const span = Number(section.dataset.scrub) * window.innerHeight;
      const enhanced = Boolean(span && enhancedAllowed);
      section.dataset.playing = enhanced ? 'scroll' : 'entry';
      const animations: Animation[] = [];
      let end = 0;
      for (const node of section.querySelectorAll<HTMLElement>('[data-cue]')) {
        const name = node.dataset.cue ?? '';
        const frames = keyframes[name];
        if (!frames) continue;
        if (!enhanced && name === 'slip') continue;
        if (enhanced && name === 'slipLite') continue;
        const delay = Number(node.dataset.start);
        const cueEnd = Number(node.dataset.end);
        const animation = node.animate(frames, { delay, duration: cueEnd - delay, easing: ease, fill: 'both' });
        if (enhanced) {
          animation.pause();
          animation.currentTime = 0;
        }
        animations.push(animation);
        end = Math.max(end, cueEnd);
      }
      if (!animations.length) return finish(section);

      const state: RunningScene = {
        section, animations, end, enhanced, span,
        startScroll: section.id === 'hero' ? 0 : window.scrollY + section.getBoundingClientRect().top - window.innerHeight * entryLine,
        entered: performance.now(), slowFrames: 0, lastFrame: 0,
      };
      running.set(section, state);
      Promise.all(animations.map((animation) => animation.finished)).then(() => finish(section)).catch(() => {});
      if (enhanced && !frame) frame = requestAnimationFrame(runFrame);
    }

    function settleTarget(target: Element | null) {
      const section = target?.closest<HTMLElement>('[data-scene]');
      if (section) finish(section);
    }

    function settleHash() {
      settleTarget(document.getElementById(readFragment()));
    }

    const onFocus = (event: FocusEvent) => settleTarget(event.target instanceof Element ? event.target : null);
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const section = entry.target as HTMLElement;
        if (entry.isIntersecting) start(section);
        else if (running.has(section) || entry.boundingClientRect.bottom < 0) finish(section);
      }
    }, { rootMargin: '0px 0px -36% 0px' });

    settleHash();
    element.addEventListener('focusin', onFocus);
    window.addEventListener('hashchange', settleHash);
    scenes.forEach((section) => observer.observe(section));

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      element.removeEventListener('focusin', onFocus);
      window.removeEventListener('hashchange', settleHash);
      for (const section of running.keys()) finish(section);
    };
  }, [root, motionOff]);
}

export function readFragment() {
  const fragment = window.location.hash.slice(1);
  try { return decodeURIComponent(fragment); } catch { return fragment; }
}

