import { compact, saveData } from './media';
// The center has its own 60 fps Blender track. Only the orbit lines rotate in
// CSS. The browser decodes each frame and its silhouette together.
export class Tumble {
  private el;
  private video;
  private backup;
  private mode: string | null = null;
  private series = '';
  private watchdog?: number;
  private startFrame = 0;
  private attempt = 0;
  constructor(hero: HTMLElement, signal: AbortSignal) {
    this.el = hero.querySelector<HTMLElement>('[data-object=loop]')!;
    this.video = this.el.querySelector('video')!;
    this.video.muted = true;
    this.video.addEventListener(
      'playing',
      () => {
        if (this.mode !== this.series || this.video.paused) return;
        this.video.style.removeProperty('opacity');
        this.el.classList.remove('fallback');
        this.el.classList.add('ready');
      },
      { signal },
    );
    this.video.addEventListener('error', () => this.fallback(), { signal });
    this.backup = this.el.querySelector<HTMLImageElement>('.backup')!;
    this.backup.addEventListener(
      'load',
      () => {
        if (!this.mode || !this.backup.hasAttribute('src')) return;
        this.mode = 'webp';
        this.el.classList.remove('fallback');
        this.el.classList.add('alternate');
      },
      { signal },
    );
  }
  private prepare() {
    if (!this.video.hasAttribute('src')) {
      this.series = compact() ? 's' : 'l';
      this.video.preload = 'auto';
      this.video.src = '/orbit/' + this.series + '/tumble.mp4?v=7';
    }
  }
  play() {
    const attempt = ++this.attempt;
    this.mode = 'poster';
    if (
      this.video.error ||
      saveData() ||
      !this.video.canPlayType('video/mp4') ||
      !window.SVGFECompositeElement
    ) {
      this.fallback();
      return;
    }
    const first = !this.video.hasAttribute('src');
    this.prepare();
    this.mode = this.series;
    if (!first) return this.start(attempt);
    // Let the first media surface and lens reach the compositor before starting
    // the clock. Keep the poster visible and never wait for a preload event.
    this.video.style.opacity = '0.004';
    let paints = 0;
    const present = () => {
      if (attempt !== this.attempt || this.mode !== this.series) return;
      if (++paints < 4) this.startFrame = requestAnimationFrame(present);
      else this.start(attempt);
    };
    this.startFrame = requestAnimationFrame(present);
  }
  private start(attempt: number) {
    // Autoplay can stay pending or a decoder can stall after "playing".
    // Check the media clock, without polling on every animation frame.
    let last = this.video.currentTime;
    const check = () => {
      if (this.attempt !== attempt || this.mode !== this.series || document.hidden) return;
      if (last === this.video.currentTime || this.video.paused) return this.fallback();
      last = this.video.currentTime;
      this.watchdog = window.setTimeout(check, 1200);
    };
    this.watchdog = window.setTimeout(check, 1800);
    this.video.play().catch(() => {
      if (attempt === this.attempt) this.fallback();
    });
  }
  private fallback() {
    if (!this.mode || this.mode === 'webp') return;
    clearTimeout(this.watchdog);
    cancelAnimationFrame(this.startFrame);
    this.video.style.removeProperty('opacity');
    this.video.pause();
    this.mode = 'poster';
    this.el.classList.remove('ready');
    this.el.classList.add('fallback');
    if (!saveData() && !this.backup.hasAttribute('src')) {
      this.backup.src = '/orbit/s/tumble.webp?v=7';
    }
  }
  reset() {
    this.attempt++;
    cancelAnimationFrame(this.startFrame);
    this.video.style.removeProperty('opacity');
    clearTimeout(this.watchdog);
    this.mode = null;
    this.video.pause();
    this.backup.removeAttribute('src');
    this.el.classList.remove('ready', 'fallback', 'alternate');
  }
}
