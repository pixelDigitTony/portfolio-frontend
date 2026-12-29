import { StarField } from './StarField';
import { Tumble } from './Tumble';
export function createOpening(hero: HTMLElement, signal: AbortSignal) {
  const loop = new Tumble(hero, signal),
    field = new StarField(hero, signal);
  // Elapsed time drives the independent outer paths and the pointer trails.
  let openingFrame = 0,
    elapsed = 0;
  let orbits: Animation[] = [];
  function startOrbits(time: number) {
    if (!Element.prototype.animate) return;
    orbits = ['.sky', '.near'].map((selector) => {
      const a = hero
        .querySelector(selector)!
        .animate([{ transform: 'rotate(0deg)' }, { transform: 'rotate(-360deg)' }], {
          duration: 52000,
          easing: 'linear',
          iterations: Infinity,
        });
      a.currentTime = time;
      return a;
    });
  }
  function stopOpening() {
    cancelAnimationFrame(openingFrame);
    openingFrame = 0;
    for (const a of orbits) a.cancel();
    orbits = [];
    loop.reset();
    field.enabled = false;
    field.clear(true);
    field.tip.hidden = true;
  }
  function runOpening() {
    if (openingFrame) return;
    startOrbits(elapsed);
    loop.play();
    let last = performance.now(),
      slow = 0;
    function tick(now: number) {
      const delta = Math.max(0, now - last);
      if (delta > 34) {
        if (++slow >= 3) field.light = true;
      } else slow = Math.max(0, slow - 0.025);
      elapsed += delta;
      last = now;
      field.draw(elapsed, delta);
      openingFrame = requestAnimationFrame(tick);
    }
    tick(last);
  }

  return {
    stop: stopOpening,
    sync(rect: DOMRect, top: number, bottom: number, off: boolean) {
      const visible = rect.bottom > top && rect.top < bottom;
      if (visible) field.layout(rect, top, bottom, !off);
      if (visible && !off) runOpening();
      else if (openingFrame) stopOpening();
    },
  };
}
