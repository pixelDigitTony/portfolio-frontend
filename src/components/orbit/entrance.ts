// Animate only the visual children. The hit areas never move.
export function entrance(section: HTMLElement) {
  const running: Animation[] = [];
  function move(
    sel: string,
    from: Keyframe | ((i: number) => Keyframe),
    to: Keyframe,
    delay: number,
    duration: number,
    stagger = 0,
    easing = 'cubic-bezier(.2,.74,.2,1)',
  ) {
    section.querySelectorAll(sel).forEach((el, i) => {
      const start = typeof from === 'function' ? from(i) : from;
      // Keep the intro's final text layers in place while the film plays.
      // Dropping three transforms at once can interrupt the first turn.
      const fill = section.id === 'hero' ? 'both' : 'backwards';
      const a = el.animate([start, to], { duration, delay: delay + stagger * i, easing, fill });
      running.push(a);
    });
  }
  const lift = (sel: string, d = 0, ms = 560, gap = 0) =>
    move(
      sel,
      { opacity: 0, transform: 'translateY(24px)' },
      { opacity: 1, transform: 'translateY(0)' },
      d,
      ms,
      gap,
    );
  const reveal = (sel: string, d = 0, ms = 610) =>
    move(sel, { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)' }, d, ms);
  switch (section.id) {
    case 'hero':
      lift('h1', 30, 620);
      lift('.role,.lede', 180, 470, 75);
      break;
    case 'profile':
      reveal('.pulse', 100, 780);
      move(
        '.speed>div:last-child',
        { transform: 'translateX(-45%)', opacity: 0 },
        { transform: 'translateX(0)', opacity: 1 },
        330,
        580,
      );
      lift('.result,.metrics', 580, 460, 70);
      break;
    case 'payroll-case':
      lift('.case h2', 0, 650);
      reveal('.case em', 170, 650);
      lift('.case .lede', 360, 550);
      break;
    case 'work-projects':
      for (const child of ['.art', 'h3', 'span'])
        move(
          '.projects summary ' + child,
          (i) => ({ opacity: 0, transform: 'translateX(' + (i % 2 ? '22' : '-22') + '%)' }),
          { opacity: 1, transform: 'translateX(0)' },
          60,
          650,
          115,
        );
      reveal('h2', 0, 470);
      break;
    case 'experience':
      move('.timeline', { clipPath: 'inset(0 0 99% 0)' }, { clipPath: 'inset(0 0 0% 0)' }, 0, 960);
      lift('summary span', 100, 460, 125);
      break;
    case 'skills':
      move('.system g', { rotate: '-105deg', opacity: 0.1 }, { rotate: '0deg', opacity: 1 }, 0, 850, 90);
      lift('dl>div', 190, 500, 90);
      break;
    case 'personal-projects':
      move(
        '.proof',
        { transform: 'perspective(1050px) rotateY(72deg)', opacity: 0.25 },
        { transform: 'perspective(1050px) rotateY(0deg)', opacity: 1 },
        80,
        850,
      );
      lift('.proof h3,.proof p', 380, 480, 80);
      break;
    case 'services':
      move('.routes', { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)' }, 0, 610);
      for (const child of ['h3', 'p'])
        move(
          '.paths ' + child,
          (i) => ({ transform: 'translateX(' + (i ? '-' : '') + '28%)', opacity: 0 }),
          { transform: 'translateX(0)', opacity: 1 },
          240,
          650,
        );
      move('.btn', { opacity: 0.28 }, { opacity: 1 }, 350, 490);
      break;
    case 'pricing':
      move(
        '.rates li',
        { transform: 'translateY(-30px)', opacity: 0 },
        { transform: 'translateY(0)', opacity: 1 },
        20,
        450,
        95,
      );
      reveal('.rate-note', 470, 480);
      break;
    case 'contact':
      move(
        '.portrait img',
        { clipPath: 'circle(4% at 50% 48%)' },
        { clipPath: 'circle(72% at 50% 48%)' },
        0,
        800,
      );
      move('.rings', { rotate: '50deg' }, { rotate: '0deg' }, 0, 1020);
      lift('h2,.who', 130, 510, 80);
      move('.address,.actions,.social', { opacity: 0.2 }, { opacity: 1 }, 290, 510, 80);
      break;
  }
  return running;
}
