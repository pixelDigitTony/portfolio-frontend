import { clamp, compact, saveData } from './media';
// Payroll can be scrubbed in either direction. Keep only nearby poses decoded.
class Sequence {
  readonly el;
  private canvas;
  private ctx;
  private waiting = new Set<number>();
  private cache = new Map<number, HTMLImageElement>();
  private failed = new Set<number>();
  private queue: number[] = [];
  private epoch = 0;
  private direction = 1;
  private mode: string | null = null;
  private index: number | null = null;
  private target: number | null = null;
  constructor(section: HTMLElement) {
    this.el = section.querySelector<HTMLElement>('[data-object=dial]')!;
    this.canvas = this.el.querySelector('canvas')!;
    this.ctx = this.canvas.getContext('2d');
  }
  reset() {
    if (!this.mode) return;
    this.mode = null;
    this.epoch++;
    this.cache.clear();
    this.failed.clear();
    this.waiting.clear();
    this.canvas.width = this.canvas.height = 1;
    this.el.classList.remove('ready');
    this.index = this.target = null;
    delete this.el.dataset.pose;
  }
  aim(p: number, lite: boolean) {
    if (!this.ctx) return;
    const mode = compact() || lite ? 's' : 'l';
    if (mode !== this.mode) {
      this.reset();
      this.mode = mode;
    }
    const step = lite ? 2 : 1;
    const t = 1 + step * Math.round((clamp(p) * (33 - 1)) / step);
    if (this.target === t) return;
    if (this.target) this.direction = t > this.target ? 1 : -1;
    this.target = t;
    const neighbors = lite ? [0, 1, -1, 2] : [0, 1, 2, -1, 3, 4, -2];
    this.queue = neighbors.map((n) => t + n * step * this.direction).filter((i) => i >= 1 && i <= 33);
    for (const j of this.cache.keys()) if (!this.queue.includes(j)) this.cache.delete(j);
    this.draw();
    this.load();
  }
  draw() {
    if (!this.ctx || !this.target) return;
    const frame = this.cache.get(this.target);
    if (!frame || this.index === this.target) return;
    if (this.canvas.width !== frame.width) this.canvas.width = this.canvas.height = frame.width;
    this.ctx.clearRect(0, 0, frame.width, frame.width);
    this.ctx.drawImage(frame, 0, 0);
    this.index = this.target;
    this.el.dataset.pose = String(this.index);
    this.el.classList.add('ready');
  }
  load() {
    if (!this.mode) return;
    for (const index of this.queue) {
      if (this.waiting.size >= 2) break;
      if (this.waiting.has(index) || this.cache.has(index) || this.failed.has(index)) continue;
      const frame = new Image(),
        generation = this.epoch;
      this.waiting.add(index);
      frame.decoding = 'async';
      frame.src = '/orbit/' + this.mode + '/dial' + index + '.webp';
      frame
        .decode()
        .then(() => {
          if (generation !== this.epoch) return;
          if (this.queue.includes(index)) this.cache.set(index, frame);
          this.draw();
        })
        .catch(() => {
          if (generation === this.epoch) this.failed.add(index);
        })
        .finally(() => {
          if (generation !== this.epoch) return;
          this.waiting.delete(index);
          this.load();
        });
    }
  }
}

// A deliberate comparison owns the dial until the next natural scroll.
export class PayrollDial {
  private sequence;
  private clock;
  private buttons;
  private progress = 1;
  private frame = 0;
  private override: number | null = null;
  private lastTime = 0;
  private misses = 0;
  private light = false;
  private off = false;

  constructor(section: HTMLElement, signal: AbortSignal) {
    this.sequence = new Sequence(section);
    this.clock = section.querySelector<HTMLElement>('.clock')!;
    this.buttons = Array.from(section.querySelectorAll('.compare button'));
    this.buttons.forEach((b, i) =>
      b.addEventListener('click', () => this.play(this.progress, i, 800), { signal }),
    );
  }
  private update(p: number) {
    this.progress = p;
    const { clock, buttons, sequence } = this;
    const after = p >= 0.82,
      before = p <= 0.2;
    const state = after ? 'after' : before ? 'before' : 'winding';
    if (clock.dataset.state !== state) {
      clock.dataset.state = state;
      clock.querySelector('strong')!.textContent = after ? '~½' : before ? '3' : '';
      clock.querySelector('small')!.textContent = after ? 'business day' : before ? 'business days' : '';
      buttons.forEach((b, i) => b.setAttribute('aria-pressed', String(i === 0 ? before : after)));
    }
    clock.style.setProperty('--end', String(clamp((p - 0.62) * 3)));
    if (this.off || saveData()) {
      const img = sequence.el.querySelector('img')!;
      const url = '/orbit/' + (compact() ? 's' : 'l') + '/dial' + (after ? '33' : '1') + '.webp';
      if (img.getAttribute('src') !== url) {
        sequence.el.querySelector('source')!.srcset = url;
        img.src = url;
      }
    } else sequence.aim(p, this.light);
  }
  interrupt() {
    cancelAnimationFrame(this.frame);
    this.frame = 0;
    this.override = null;
  }
  reset() {
    this.interrupt();
    this.sequence.reset();
  }
  motion(off: boolean) {
    this.off = off;
    this.reset();
    if (off || saveData()) this.update(1);
  }
  play(from = 0, to = 1, ms = 1250) {
    this.interrupt();
    this.override = to;
    if (this.off || saveData()) return this.update(to);
    const start = performance.now();
    const tick = (now: number) => {
      const p = clamp((now - start) / ms);
      this.update(from + (to - from) * p);
      this.frame = p < 1 ? requestAnimationFrame(tick) : 0;
    };
    this.frame = requestAnimationFrame(tick);
  }
  sync(now: number, rail: DOMRect, h: number, top: number) {
    if (rail.bottom <= 0 || rail.top >= h) {
      this.reset();
      return;
    }
    if (this.off || saveData() || this.frame) return;
    const gap = now - this.lastTime;
    if (this.lastTime && gap > 34 && gap < 140) this.misses++;
    else if (gap > 200) this.misses = 0;
    if (this.misses >= 3) this.light = true;
    this.lastTime = now;
    this.update(this.override ?? clamp((h * 0.88 - rail.top) / (h * 0.88 - top)));
  }
}
