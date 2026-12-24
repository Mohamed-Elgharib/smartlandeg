/**
 * Moves the world behind a product page.
 *
 * The drawn scene (`[data-stage]`) and the product standing in it
 * (`[data-stage-pack]`) are two fixed layers the size of the window. A scroll
 * does not touch them, so this file is what makes them answer to it:
 *
 *   down the page   the view closes in on the product, a few percent by the foot
 *   a fast scroll   the product tips against it, and stands up again after
 *   the pointer     the scene leans one way and the product the other
 *
 * Each is one `transform` on a layer, which the compositor applies without
 * drawing anything again. Nothing runs while nothing is changing, and none of
 * it for a visitor who prefers reduced motion. (The scene's own loops are
 * stepped by motion.ts, like any other scene's.)
 */
const stage = document.querySelector<HTMLElement>('[data-stage]');
const pack = document.querySelector<HTMLElement>('[data-stage-pack]');

/* On a phone the name card sits above the product on the first screen, and
   how tall it is depends on the name. Tell the stage how much of the screen is
   left under it, so the product is sized to stand clear (world.css, `--room`).
   Measured when the width changes, not when the browser's own bar hides: the
   product should not grow under a thumb. */
const head = document.querySelector<HTMLElement>('.panel__head');
if (pack && head) {
  const columns = matchMedia('(min-width: 1024px)');
  let width = -1;
  const room = () => {
    const w = document.documentElement.clientWidth;
    if (w === width) return;
    width = w;
    if (columns.matches) pack.style.removeProperty('--room');
    else pack.style.setProperty('--room', `${Math.round(window.innerHeight - (head.getBoundingClientRect().bottom + window.scrollY))}px`);
  };
  room();
  window.addEventListener('load', () => { width = -1; room(); });
  window.addEventListener('resize', room, { passive: true });
  document.fonts?.ready.then(() => { width = -1; room(); });
}

if (stage && pack && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;

  let vw = 0;
  let max = 1;
  const measure = () => {
    vw = document.documentElement.clientWidth;
    max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  };

  /** The pointer across the window, -1 → 1: where it is, and where the layers have got to. */
  let aim = 0;
  let at = 0;
  /** The product's tip, in degrees. */
  let lean = 0;
  let lastY = window.scrollY;
  let lastT = performance.now();
  let raf = 0;
  let was = '';

  const draw = (now: number) => {
    raf = 0;
    const y = window.scrollY;
    const speed = Math.max(-1, Math.min(1, (y - lastY) / Math.max(1, now - lastT) / 3));
    lastY = y;
    lastT = now;

    lean += (speed * -4.5 - lean) * 0.14;
    at += (aim - at) * 0.09;
    if (Math.abs(lean) < 0.01) lean = 0;
    if (Math.abs(aim - at) < 0.002) at = aim;

    const zoom = (1 + Math.min(1, Math.max(0, y / max)) * 0.06).toFixed(4);
    const shift = at * vw * 0.008;
    const to = `${zoom}|${shift.toFixed(1)}|${lean.toFixed(2)}`;
    if (to !== was) {
      was = to;
      stage.style.transform = `translate3d(${(-shift).toFixed(1)}px,0,0) scale(${zoom})`;
      pack.style.transform = `translate3d(${(shift * 1.5).toFixed(1)}px,0,0) scale(${zoom}) rotate(${lean.toFixed(2)}deg)`;
    }
    if (speed !== 0 || lean !== 0 || at !== aim) queue();
  };
  const queue = () => {
    if (!raf) raf = requestAnimationFrame(draw);
  };

  measure();
  queue();
  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', () => { measure(); queue(); }, { passive: true });
  window.addEventListener('load', () => { measure(); queue(); });
  if ('ResizeObserver' in window) new ResizeObserver(measure).observe(document.body);

  if (fine) {
    window.addEventListener(
      'pointermove',
      (e) => {
        aim = (e.clientX / Math.max(1, vw)) * 2 - 1;
        queue();
      },
      { passive: true },
    );
    document.documentElement.addEventListener('pointerleave', () => {
      aim = 0;
      queue();
    });
  }
}
