// Movement that shows people where they are going. All of it is skipped for people who prefer less motion.
const calm = matchMedia('(prefers-reduced-motion: reduce)');

/** Change the page and let the pictures glide to their new places. Resolves when they have settled. */
export async function morph(change: () => void) {
  if (calm.matches || !document.startViewTransition) return change();
  const transition = document.startViewTransition(change);
  transition.ready.catch(() => {}); // a newer change took over
  await transition.finished;
}

let trip = 0;

/** Scroll to a part of the page slowly enough to see the rest go by, then give it a little nudge. */
export async function travel(target: HTMLElement) {
  const id = ++trip;
  const margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
  const goal = () => Math.min(target.getBoundingClientRect().top + scrollY - margin, document.documentElement.scrollHeight - innerHeight);
  const jump = (top: number) => scrollTo({ top, behavior: 'instant' });

  // Keyboard and screen reader users carry on from the place they arrive at.
  target.tabIndex = -1;
  target.focus({ preventScroll: true });
  if (calm.matches) return jump(goal());

  const from = scrollY;
  const time = Math.min(1100, 450 + Math.abs(goal() - from) * 0.15);
  // Anyone who starts scrolling themselves takes over straight away.
  const stop = () => void trip++;
  const inputs = ['wheel', 'touchstart', 'pointerdown', 'keydown'] as const;
  inputs.forEach((name) => addEventListener(name, stop, { passive: true }));
  await new Promise<void>((done) => {
    let start: number | undefined;
    const step = (now: number) => {
      if (id !== trip) return done();
      start ??= now;
      const t = Math.min(1, (now - start) / time);
      const eased = t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2;
      jump(from + (goal() - from) * eased);
      if (t < 1) requestAnimationFrame(step);
      else done();
    };
    requestAnimationFrame(step);
  });
  inputs.forEach((name) => removeEventListener(name, stop));
  if (id !== trip) return;

  target.querySelector('.pile, .sheet')?.animate(
    [{ transform: 'none' }, { transform: 'rotate(-1.2deg)' }, { transform: 'rotate(0.6deg)' }, { transform: 'none' }],
    { duration: 420, easing: 'ease-in-out' },
  );
}
