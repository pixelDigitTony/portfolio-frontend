// All coordinates are local to the introduction. The copy and controls never transform.
import { clamp, compact } from './media';
import offsets from '@/assets/orbit-lens.png?inline';

export class StarField {
  private sky;
  private lens;
  private art;
  private map;
  private warp;
  readonly tip;
  private bg;
  private fg;
  enabled = false;
  light = false;
  private power = 0;
  private radius = 0;
  private used = false;
  private extent = 0.82;
  private prepared = false;
  private primeFrame = 0;
  private active = false;
  private compact?: boolean;
  private x = 0;
  private y = 0;
  private originX = 0;
  private originY = 0;
  private cx?: number;
  private cy?: number;
  private bx?: number;
  private by?: number;
  private bp = 0;
  private px?: number;
  private py?: number;
  private skyTime = 0;
  private skyPower = 0;
  private lastPaint = 0;
  private left = 0;
  private top = 0;
  private bottom = 0;
  private head = 0;
  private foot = 0;
  private width = 0;
  private height = 0;
  private artLeft = 0;
  private artTop = 0;
  private artSize = 0;
  private hold?: number;
  private finger?: { identifier: number; x: number; y: number; held: boolean };
  private tint!: CanvasGradient;
  private lanes: number[][][] = [];
  private stars: { x: number; y: number; r: number; a: number; color: string; flare: boolean }[] = [];
  private stream: { phase: number; speed: number; r: number; angle: number; color: string; size: number }[] =
    [];
  constructor(hero: HTMLElement, signal: AbortSignal) {
    this.sky = hero.querySelector<HTMLCanvasElement>('.starfield')!;
    this.lens = hero.querySelector<HTMLCanvasElement>('.gravity')!;
    this.art = hero.querySelector<HTMLElement>('.light-field')!;
    this.map = document.querySelector('#light-bend feImage')!;
    this.warp = document.querySelector('#light-bend feDisplacementMap')!;
    this.tip = hero.querySelector<HTMLElement>('.touch-tip')!;
    // Prefer software-backed 2D layers to avoid a shader compilation pause on
    // the first drag. Only the small foreground layer moves every frame.
    this.bg = this.sky.getContext('2d', { willReadFrequently: true });
    this.fg = this.lens.getContext('2d', { willReadFrequently: true });
    if (!this.bg || !this.fg) return;
    this.input(hero, signal);
  }
  // Prime both raster paths together before the first gesture. The displacement
  // stays below a tenth of a pixel. Draw the real trails at one alpha step so
  // the browser allocates the blended canvas surface without a visible cue.
  private prepareLayers() {
    if (this.prepared || !this.enabled) return;
    this.prepared = true;
    const x = this.artSize / 2 - this.radius;
    this.map.setAttribute('x', String(x));
    this.map.setAttribute('y', String(x));
    this.warp.setAttribute('scale', '0.1');
    this.art.style.filter = 'url(#light-bend)';
    this.lens.style.transform = 'translate3d(' + (x + this.artLeft) + 'px,' + (x + this.artTop) + 'px,0)';
    this.lens.hidden = false;
    this.paintLens(0, 1, 1 / 255);
    this.primeFrame = requestAnimationFrame(() => {
      this.primeFrame = requestAnimationFrame(() => this.finishPreparation());
    });
  }
  private finishPreparation() {
    if (!this.primeFrame) return;
    cancelAnimationFrame(this.primeFrame);
    this.primeFrame = 0;
    this.lens.hidden = true;
    this.art.style.filter = '';
    this.warp.setAttribute('scale', '0');
  }
  deflect() {
    const R = this.radius;
    const x = this.x - this.artLeft,
      y = this.y - this.artTop;
    const near = x >= -R && y >= -R && x < this.artSize + R && y < this.artSize + R;
    const apply = near && this.power > 0 && this.map.hasAttribute('href');
    this.art.classList.toggle('bending', apply);
    if (!apply) return;
    if (x !== this.bx) this.map.setAttribute('x', String(x - R));
    if (y !== this.by) this.map.setAttribute('y', String(y - R));
    if (this.power !== this.bp) this.warp.setAttribute('scale', String(this.extent * R * this.power));
    this.bx = x;
    this.by = y;
    this.bp = this.power;
  }
  private input(hero: HTMLElement, signal: AbortSignal) {
    const hover = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || this.finger || !this.enabled) return;
      this.point(e.clientX, e.clientY);
    };
    hero.addEventListener('pointerenter', hover, { signal });
    hero.addEventListener('pointermove', hover, { signal, passive: true });
    hero.addEventListener(
      'pointerleave',
      (e) => {
        if (e.pointerType === 'mouse') this.clear();
      },
      { signal },
    );
    // Let the browser take taps, text selection, swipes and pinch zoom. Only a
    // deliberate single-finger hold in the artwork or open sky owns its drag.
    hero.addEventListener(
      'touchstart',
      (e) => {
        this.clear();
        if (
          !this.enabled ||
          e.touches.length !== 1 ||
          !(e.target instanceof Element) ||
          e.target.closest('a,button,h1,p,.location span')
        )
          return;
        const { identifier, clientX: x, clientY: y } = e.touches[0];
        this.finger = { identifier, x, y, held: false };
        this.hold = window.setTimeout(() => {
          if (!this.finger) return;
          this.finger.held = true;
          this.tip.hidden = this.used = true;
          this.point(x, y);
        }, 280);
      },
      { signal, passive: true },
    );
    hero.addEventListener(
      'touchmove',
      (e) => {
        const f = this.finger;
        if (!f) return;
        if (e.touches.length !== 1 || e.touches[0].identifier !== f.identifier || !e.cancelable)
          return this.clear();
        const { clientX: x, clientY: y } = e.touches[0];
        if (!f.held) {
          if (Math.hypot(x - f.x, y - f.y) > 8) this.clear();
          return;
        }
        if (this.point(x, y)) e.preventDefault();
      },
      { signal, passive: false },
    );
    for (const type of ['touchend', 'touchcancel'])
      hero.addEventListener(type, () => this.clear(), { signal, passive: true });
    hero.addEventListener(
      'contextmenu',
      (e) => {
        if (this.finger?.held) e.preventDefault();
      },
      { signal },
    );
    window.addEventListener('blur', () => this.clear(true), { signal });
  }
  private point(x: number, y: number) {
    if (
      !this.enabled ||
      x < this.left ||
      x >= this.left + this.width ||
      y < Math.max(this.top, this.head) ||
      y >= Math.min(this.bottom, this.foot)
    ) {
      this.clear();
      return false;
    }
    this.x = x - this.left;
    this.y = y - this.top;
    if (!this.active) {
      this.originX = this.x;
      this.originY = this.y;
    }
    this.active = true;
    return true;
  }
  clear(now = false) {
    this.finishPreparation();
    clearTimeout(this.hold);
    this.finger = undefined;
    this.active = false;
    if (now && this.power) {
      this.power = 0;
      this.lens.hidden = true;
      this.deflect();
      this.skyPower = 0;
      this.paintSky();
    }
  }
  layout(rect: DOMRect, head: number, foot: number, enabled: boolean) {
    if (!this.bg || !this.fg) return;
    const box = this.art.getBoundingClientRect();
    this.artLeft = box.left - rect.left;
    this.artTop = box.top - rect.top;
    this.artSize = box.width;
    if (enabled && !this.map.hasAttribute('href')) this.map.setAttribute('href', offsets);
    this.enabled = enabled;
    this.tip.hidden = !enabled || this.used;
    const w = Math.round(rect.width),
      h = Math.round(rect.height);
    const resize = w !== this.width || h !== this.height || this.compact !== compact();
    if (!enabled || resize) this.clear(true);
    else if (this.top !== rect.top) {
      if (this.finger) this.clear();
      else if (this.active) this.y += this.top - rect.top;
    }
    Object.assign(this, { top: rect.top, left: rect.left, bottom: rect.bottom, head, foot });
    if (this.active && (this.y < 0 || this.y >= h)) this.clear();
    if (!resize) {
      this.prepareLayers();
      return;
    }
    this.width = w;
    this.height = h;
    this.compact = compact();
    this.radius = this.compact ? 158 : 236;
    this.bp = 0;
    this.map.setAttribute('width', String(2 * this.radius));
    this.map.setAttribute('height', String(2 * this.radius));
    this.cx = this.cy = this.bx = this.by = undefined;
    const prepare = (
      canvas: HTMLCanvasElement,
      ctx: CanvasRenderingContext2D,
      width: number,
      height: number,
      scale: number,
    ) => {
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
    };
    prepare(
      this.sky,
      this.bg,
      w,
      h,
      Math.min(devicePixelRatio, this.compact ? 1.25 : 1.5, Math.sqrt(1450000 / (w * h))),
    );
    const size = 2 * this.radius;
    prepare(this.lens, this.fg, size, size, Math.min(devicePixelRatio, 1.5));
    this.lens.style.width = this.lens.style.height = size + 'px';
    this.fg.translate(this.radius, this.radius);
    // Fixed star identities make the sky return to the same coordinates on release.
    let seed = 3785;
    const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const colors = ['#eee7ff', '#f6f2ff', '#995cff', '#52e4ee', '#f077ea'];
    this.stars = Array.from({ length: Math.min(860, Math.round((w * h) / 1850)) }, (_, i) => ({
      x: w * rand(),
      y: h * rand(),
      r: 0.38 + rand() ** 3 * 1.04,
      a: 0.25 + rand() * 0.73,
      color: colors[Math.floor(rand() ** 1.8 * 5)],
      flare: i % 37 === 0,
    }));
    this.stream = Array.from({ length: this.compact ? 45 : 82 }, (_, i) => ({
      phase: rand(),
      speed: 0.36 + 0.35 * rand(),
      r: 0.42 + rand() * 0.54,
      angle: rand() * Math.PI * 2,
      color: colors[i % 5],
      size: 0.65 + rand() ** 2 * 1.15,
    }));
    const gap = this.compact ? 5 : 7,
      base = h * (this.compact ? 0.26 : 0.56);
    this.lanes = Array.from({ length: 9 }, (_, i) => {
      const points = [];
      for (let x = -gap; x <= w + gap; x += gap) {
        const u = x / w;
        points.push([
          x,
          base +
            (this.compact ? 56 : 118) * Math.cos(4.6 * u - 0.45) +
            (i - 4) * (7 + 14 * Math.sin(3.8 * u + 0.42)),
        ]);
      }
      return points;
    });
    this.tint = this.bg.createLinearGradient(0, 0, w, 0);
    this.tint.addColorStop(0, '#995cff');
    this.tint.addColorStop(0.48, '#995cff');
    this.tint.addColorStop(0.83, '#52e4ee');
    this.tint.addColorStop(1, '#f077ea');
    this.paintSky();
    this.prepareLayers();
  }
  // Project each source star outwards. Close alignment also creates a fainter,
  // inverted image on the far side. Tangential stretching follows that alignment.
  private bend(x: number, y: number) {
    const dx = x - this.x,
      dy = y - this.y;
    const d2 = dx * dx + dy * dy,
      R = this.radius;
    if (d2 >= R * R) return [x, y, 0];
    const d = Math.sqrt(d2) || 0.001;
    const p = this.power * (1 - d2 / (R * R)) ** 2;
    const shift = (Math.sqrt(d2 + 4 * (0.27 * R) ** 2 * p) - d) * 0.5;
    const u = dx / d,
      v = dy / d;
    return [x + u * shift, y + v * shift, p, this.x - u * shift, this.y - v * shift, shift / d];
  }
  paintSky() {
    const g = this.bg!,
      w = this.width,
      h = this.height,
      active = this.power > 0;
    g.clearRect(0, 0, w, h);
    const compact = this.compact;
    g.strokeStyle = this.tint;
    for (let j = -4; j <= 4; j++) {
      const inverted = active ? new Path2D() : null;
      let lastX = NaN,
        lastY = NaN;
      g.beginPath();
      for (const [x, y] of this.lanes[j + 4]) {
        if (active) {
          const [sx, sy, p, tx, ty] = this.bend(x, y);
          if (Math.abs(sx - lastX) + Math.abs(sy - lastY) > this.radius * 0.24) {
            g.moveTo(sx, sy);
            if (p) inverted?.moveTo(tx, ty);
          } else {
            g.lineTo(sx, sy);
            if (p) inverted?.lineTo(tx, ty);
          }
          lastX = sx;
          lastY = sy;
        } else g.lineTo(x, y);
      }
      g.lineWidth = j === 0 ? 1.2 : 0.8;
      g.globalAlpha = 0.14 * (1 - Math.abs(j) * 0.13);
      g.stroke();
      if (active) {
        g.globalAlpha *= this.power * 0.78;
        if (inverted) g.stroke(inverted);
      }
    }
    for (const star of this.stars) {
      const { a, color, flare } = star;
      let { x, y, r } = star,
        p = 0,
        tx = 0,
        ty = 0,
        stretch = 0;
      if (active) [x, y, p, tx, ty, stretch] = this.bend(x, y);
      const dim = (compact ? star.y > h * 0.45 : star.x < w * 0.46) ? 0.44 : 1;
      g.globalAlpha = Math.min(1, a * dim + p * 0.48);
      g.fillStyle = color;
      r *= 1 + p * 0.46;
      if (p > 0.04) {
        const angle = Math.atan2(y - this.y, x - this.x);
        const arc = Math.min(0.38, (r * (1 + stretch * 1.5)) / Math.hypot(x - this.x, y - this.y));
        g.strokeStyle = color;
        g.lineWidth = r * 1.32;
        g.beginPath();
        g.arc(this.x, this.y, Math.hypot(x - this.x, y - this.y), angle - arc, angle + arc);
        g.stroke();
        if (stretch > 0.15) {
          g.globalAlpha *= Math.min(0.9, stretch) * p;
          g.beginPath();
          g.arc(
            this.x,
            this.y,
            Math.hypot(tx - this.x, ty - this.y),
            angle + Math.PI - arc,
            angle + Math.PI + arc,
          );
          g.stroke();
        }
      } else g.fillRect(x - r * 0.7, y - r * 0.7, r * 1.4, r * 1.4);
      if (flare) {
        g.fillRect(x - 0.48, y - 3.5 * r, 0.96, 7 * r);
        g.fillRect(x - 2.7 * r, y - 0.48, 5.4 * r, 0.96);
      }
    }
    g.globalAlpha = 1;
  }
  private paintLens(t: number, power = this.power, opacity = 1) {
    const g = this.fg!,
      R = this.radius,
      turn = Math.PI * 2;
    g.clearRect(-R, -R, 2 * R, 2 * R);
    g.save();
    g.scale(0.55 + 0.45 * power, 0.55 + 0.45 * power);
    const dx = this.originX - this.x,
      dy = this.originY - this.y;
    const drag = Math.min(1, (0.5 * R) / (Math.hypot(dx, dy) || 1));
    // A shortening radius accelerates each star. Its tail traces its earlier orbit.
    for (const s of this.stream) {
      const age = (s.phase + t * s.speed) % 1;
      const max = (R - 10) * s.r;
      const phase = s.angle + 0.34 * t;
      let x = 0,
        y = 0;
      g.beginPath();
      for (let i = 7; i >= 0; i--) {
        const a = Math.max(0, age - i * 0.013);
        const d = (1 - a) ** 0.69,
          r = max * d;
        const theta = phase - 1.7 * Math.log(d + 0.06);
        const drift = drag * d * (1 - s.r * 0.88);
        x = r * Math.cos(theta) + drift * dx;
        y = r * Math.sin(theta) + drift * dy;
        g.lineTo(x, y);
      }
      const k = opacity * power * Math.min(1, age * 4, (1 - age) * 14) * 0.86;
      g.strokeStyle = g.fillStyle = s.color;
      g.globalAlpha = k * (0.16 + 0.63 * age);
      g.lineWidth = s.size * 0.78;
      g.stroke();
      g.globalAlpha = k;
      g.beginPath();
      g.arc(x, y, s.size, 0, turn);
      g.fill();
    }
    g.restore();
  }
  draw(time: number, dt: number) {
    if (!this.active && !this.power) return;
    this.finishPreparation();
    const x = this.x,
      y = this.y;
    // Track input immediately. A high refresh display need not redraw every
    // particle or background pixel at the panel's full refresh rate.
    if (this.cx !== x || this.cy !== y) {
      this.lens.style.transform = 'translate3d(' + (x - this.radius) + 'px,' + (y - this.radius) + 'px,0)';
      this.cx = x;
      this.cy = y;
    }
    if (this.power) {
      dt = time - this.lastPaint;
      if (dt < (this.light ? 32 : 16)) return;
    }
    this.lastPaint = time;
    const old = this.power;
    this.power = clamp(old + dt * (this.active ? 1 / 160 : -1 / 230));
    this.deflect();
    if (!old || !this.power) this.lens.hidden = !this.power;
    const follow = 1 - Math.exp(-dt / 140);
    this.originX += follow * (x - this.originX);
    this.originY += follow * (y - this.originY);
    const skyChanged = this.skyPower !== this.power || this.px !== x || this.py !== y;
    if (skyChanged && (!this.power || !old || !this.compact || time - this.skyTime >= 32)) {
      this.paintSky();
      this.px = x;
      this.py = y;
      this.skyTime = time;
      this.skyPower = this.power;
    }
    if (this.power) this.paintLens(time / 1000);
  }
}
