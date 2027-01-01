import { useLayoutEffect, useRef, type RefObject } from 'react';
import { useLocation, useNavigate, useNavigationType } from 'react-router-dom';
import { entrance } from './entrance';
import { createOpening } from './opening';
import { PayrollDial } from './PayrollDial';

export function useOrbit(root: RefObject<HTMLDivElement>, projectsPending: boolean) {
  const location = useLocation();
  const navigate = useNavigate();
  const action = useNavigationType();
  const controller = useRef<ReturnType<typeof mount>>();
  const lastKey = useRef<string>();
  const jump = useRef(navigate);
  useLayoutEffect(() => {
    jump.current = navigate;
  }, [navigate]);
  useLayoutEffect(() => {
    document.documentElement.classList.add('orbit-page');
    // A saved pixel offset can belong to a different catalog or the static HTML.
    // Let the requested fragment determine the landing position across reloads.
    const restoration = history.scrollRestoration;
    if (restoration !== undefined) history.scrollRestoration = 'manual';
    const player = mount(root.current!, (hash) => jump.current({ search: window.location.search, hash }));
    controller.current = player;
    return () => {
      player.destroy();
      if (restoration !== undefined) history.scrollRestoration = restoration;
      lastKey.current = undefined;
      document.documentElement.classList.remove('orbit-page');
    };
  }, [root]);

  useLayoutEffect(() => {
    let id = location.hash.slice(1);
    try {
      id = decodeURIComponent(id);
    } catch {
      /* Treat a malformed fragment as unavailable. */
    }
    if (id.startsWith('project-') && projectsPending) {
      lastKey.current = undefined;
      return;
    }
    if (lastKey.current === location.key) return;
    if (id || lastKey.current !== undefined) controller.current?.goTo(id || 'hero', action === 'PUSH');
    lastKey.current = location.key;
  }, [location, action, projectsPending]);
}

// One coordinator per mounted page. Input never causes per-frame React renders.
function mount(root: HTMLElement, navigate: (hash: string) => void) {
  const abort = new AbortController();
  const { signal } = abort;
  const get = <T extends HTMLElement = HTMLElement>(selector: string) => root.querySelector<T>(selector)!;
  const sections = Array.from(root.querySelectorAll<HTMLElement>('main section'));
  const head = get('header'),
    foot = get('footer');
  const menu = get('#menu'),
    links = get('#links'),
    pick = get('#pick'),
    chapters = get('#chapters');
  const navLinks = Array.from(links.querySelectorAll<HTMLAnchorElement>('a[href^="#"]'));
  const replay = get<HTMLButtonElement>('#replay'),
    prev = get<HTMLButtonElement>('#prev'),
    next = get<HTMLButtonElement>('#next'),
    toggle = get<HTMLButtonElement>('#motion');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const opening = createOpening(sections[0], signal);
  const dial = new PayrollDial(get('#payroll-case'), signal);
  const seen = new Set<HTMLElement>();
  const active = new Map<HTMLElement, Animation[]>();
  let current = -1,
    raf = 0,
    openingPlayed = false,
    manual = false,
    off = false,
    y = scrollY;
  let aligned: HTMLElement | null = null;
  try {
    manual = localStorage.getItem('portfolio-motion') === 'off';
  } catch {
    /* Storage is optional. */
  }

  function closeNav() {
    chapters.hidden = true;
    pick.setAttribute('aria-expanded', 'false');
    links.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
  }
  function popup(button: HTMLElement) {
    const show = button.getAttribute('aria-expanded') === 'false';
    closeNav();
    if (!show) return;
    button.setAttribute('aria-expanded', 'true');
    if (button === menu) links.classList.add('open');
    else chapters.hidden = false;
  }
  menu.addEventListener('click', () => popup(menu), { signal });
  pick.addEventListener('click', () => popup(pick), { signal });
  document.addEventListener(
    'keydown',
    (e) => {
      if (e.key !== 'Escape') return;
      if (!chapters.hidden) pick.focus();
      if (links.classList.contains('open')) menu.focus();
      closeNav();
    },
    { signal },
  );

  function select(i: number) {
    if (current === i) return;
    current = i;
    get('#pick span').textContent = sections[i].dataset.title!;
    const mark = (el: Element, yes: boolean) =>
      yes ? el.setAttribute('aria-current', 'location') : el.removeAttribute('aria-current');
    chapters.querySelectorAll('a').forEach((a, n) => mark(a, n === i));
    root
      .querySelectorAll('.progress i')
      .forEach((tick, n) => (tick.className = n < i ? 'read' : n === i ? 'here' : ''));
    // Each header link covers its section and the chapters up to the next link.
    const group = sections.slice(0, i + 1).reverse().find((s) => navLinks.some((a) => a.hash === '#' + s.id));
    navLinks.forEach((a) => mark(a, a.hash === '#' + group?.id));
    prev.disabled = i === 0;
    next.disabled = i === sections.length - 1;
  }
  function settle(section: HTMLElement) {
    active.get(section)?.forEach((a) => a.cancel());
    active.delete(section);
  }
  function enter(section: HTMLElement, replaying = false) {
    if (section === sections[0]) {
      if (openingPlayed && !replaying) return;
      openingPlayed = true;
    }
    settle(section);
    if (!off && typeof Element.prototype.animate === 'function') active.set(section, entrance(section));
  }
  function sync(now: number) {
    raf = 0;
    if (document.hidden) return;
    const h = innerHeight,
      top = head.offsetHeight,
      bottom = h - foot.offsetHeight;
    const rects = sections.map((s) => s.getBoundingClientRect());
    const i = rects.findIndex((r) => r.bottom > h * 0.48);
    select(i === -1 ? sections.length - 1 : i);
    opening.sync(rects[0], top, bottom, off);
    rects.forEach((r, j) => {
      const s = sections[j];
      if (r.bottom < 0 || r.top > h) {
        seen.delete(s);
        if (active.has(s)) settle(s);
      } else if (r.top < h * 0.69 && r.bottom > h * 0.28 && !seen.has(s)) {
        seen.add(s);
        if (!s.contains(document.activeElement)) enter(s);
      }
    });
    dial.sync(now, rects[2], h, top);
  }
  function schedule() {
    if (!raf && !signal.aborted) raf = requestAnimationFrame(sync);
  }
  function mode() {
    off = reduced.matches || manual;
    toggle.disabled = reduced.matches;
    toggle.setAttribute('aria-pressed', String(off));
    get('#motion span').textContent = off ? 'off' : 'on';
    replay.disabled = off;
    sections.forEach(settle);
    if (off) opening.stop();
    dial.motion(off);
    schedule();
  }
  toggle.addEventListener(
    'click',
    () => {
      manual = !manual;
      try {
        localStorage.setItem('portfolio-motion', manual ? 'off' : 'auto');
      } catch {
        /* Session only. */
      }
      mode();
    },
    { signal },
  );
  reduced.addEventListener('change', mode, { signal });

  function position() {
    if (!aligned?.isConnected) return;
    aligned.scrollIntoView({ block: 'start', behavior: 'instant' });
    y = scrollY;
  }
  function goTo(id: string, run: boolean, replaying = false) {
    let target = document.getElementById(id);
    const missing = id.startsWith('project-') && !target;
    get('#missing-project').hidden = !missing;
    if (missing) target = get('#work-projects');
    const section = target?.closest('section');
    if (!target || !section || !root.contains(section)) return;
    dial.interrupt();
    closeNav();
    if (target instanceof HTMLDetailsElement) target.open = true;
    const index = sections.indexOf(section);
    seen.add(section);
    settle(section);
    const focus = target.querySelector<HTMLElement>('h1,h2,summary') ?? target;
    focus.tabIndex = focus.tagName === 'SUMMARY' ? 0 : -1;
    focus.focus({ preventScroll: true });
    aligned = target;
    position();
    select(index);
    if (run || (index === 0 && !openingPlayed)) {
      enter(section, replaying);
      if (index === 2) dial.play();
    }
    schedule();
  }
  function jumpTo(id?: string) {
    if (!id) return;
    if (window.location.hash === '#' + id) goTo(id, true);
    else navigate('#' + id);
  }
  prev.addEventListener('click', () => jumpTo(sections[current - 1]?.id), { signal });
  next.addEventListener('click', () => jumpTo(sections[current + 1]?.id), { signal });
  replay.addEventListener('click', () => goTo(sections[current]?.id, true, true), { signal });
  document.addEventListener(
    'click',
    (e) => {
      if (!(e.target instanceof Element)) return;
      if (!e.target.closest('#menu,#pick')) closeNav();
      const a = e.target.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a || !root.contains(a) || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)
        return;
      e.preventDefault();
      jumpTo(a.hash.slice(1));
    },
    { signal },
  );
  document.addEventListener(
    'focusin',
    (e) => {
      if (!(e.target instanceof Element)) return;
      const section = e.target.closest('section');
      if (section) {
        seen.add(section);
        if (e.target.matches(':focus-visible')) settle(section);
        if (e.target.matches('button,a,summary')) dial.interrupt();
      }
      if (!e.target.closest('nav,#menu,#pick')) closeNav();
    },
    { signal },
  );

  const copy = [
    'Only the author can see the draft.',
    'Review the case study before making it public.',
    'ECS deployments went from about 30 minutes to five.',
  ];
  const steps = root.querySelectorAll('.edition button');
  steps.forEach((button, i) =>
    button.addEventListener(
      'click',
      () => {
        steps.forEach((el) => el.setAttribute('aria-pressed', String(el === button)));
        get('#stamp').textContent = button.textContent;
        get('#excerpt').textContent = copy[i];
        enter(get('#personal-projects'));
      },
      { signal },
    ),
  );
  window.addEventListener(
    'scroll',
    () => {
      if (scrollY !== y) {
        y = scrollY;
        aligned = null;
        dial.interrupt();
      }
      schedule();
    },
    { passive: true, signal },
  );
  window.addEventListener('resize', schedule, { passive: true, signal });
  // Keep deep links aligned through late font and catalog loads. Release on user scroll.
  const resize =
    window.ResizeObserver &&
    new ResizeObserver(() => {
      position();
      schedule();
    });
  resize?.observe(root);
  function suspend() {
    cancelAnimationFrame(raf);
    raf = 0;
    sections.forEach(settle);
    dial.reset();
    opening.stop();
  }
  document.addEventListener('visibilitychange', () => (document.hidden ? suspend() : schedule()), { signal });
  window.addEventListener('pagehide', suspend, { signal });
  window.addEventListener(
    'pageshow',
    () => {
      position();
      schedule();
    },
    { signal },
  );
  document.fonts.ready.then(schedule);
  mode();
  return {
    goTo,
    destroy() {
      abort.abort();
      resize?.disconnect();
      suspend();
    },
  };
}
