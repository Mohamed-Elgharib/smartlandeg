/**
 * The sky above the page.
 *
 * Scroll up past the top and the page opens, from its top edge, onto its sun:
 * the world's own glyph set out like the seeds of a sunflower head — each one
 * the golden angle on from the last — turning, and winding tighter the harder
 * you pull. Let go early and it closes; pull far enough and it stays open until
 * you scroll down, click, or press Escape.
 *
 * It is drawn in the page's world: its colours and its glyph, so every page has
 * a sky of its own. Wheels and trackpads only — on a phone the same gesture is
 * the browser's pull-to-refresh, which is worth more than a surprise — and not
 * at all for a visitor who prefers reduced motion.
 */
import { lenis } from './motion';

const root = document.querySelector<HTMLElement>('.sky');
const canvas = root?.querySelector('canvas');
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(pointer: fine)').matches;

if (root && canvas && fine && !reduced) {
  const ctx = canvas.getContext('2d')!;
  const GOLDEN = Math.PI * (3 - Math.sqrt(5));

  /** How far the visitor has pulled (0 → 1), and where the drawing has got to. */
  let pull = 0;
  let shown = 0;
  let open = false;
  let lastWheel = 0;
  let atTopSince = window.scrollY <= 0 ? 0 : Infinity;
  let running = false;
  let w = 0;
  let h = 0;
  let mx = 0;
  let my = 0;

  /* --- the world's colours and glyph --------------------------------------- */

  const probe = document.createElement('canvas').getContext('2d')!;
  const rgb = (css: string): [number, number, number] => {
    probe.fillStyle = '#000';
    probe.fillStyle = css;
    probe.fillRect(0, 0, 1, 1);
    const d = probe.getImageData(0, 0, 1, 1).data;
    return [d[0], d[1], d[2]];
  };
  const lum = ([r, g, b]: number[]) => (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
  const mix = (a: number[], b: number[], t: number) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
  const css = (c: number[]) => `rgb(${c[0]} ${c[1]} ${c[2]})`;

  let ground = '#07130f';
  let palette: string[] = [];
  let sun = '#f7a52c';
  let glyphs: Path2D[] = [];

  const learn = () => {
    const style = getComputedStyle(document.body);
    const read = (name: string, fallback: string) => rgb(style.getPropertyValue(name).trim() || fallback);
    const bg = read('--w-bg', '#0c2a21');
    const ink = read('--w-ink', '#f1f2ee');
    const accent = read('--w-accent', '#a8c93b');
    const surface = read('--w-surface', '#143c30');
    // The sky is the world's dark pole, deepened; the seeds are its light ones.
    const dark = lum(bg) < lum(ink) ? bg : ink;
    const light = lum(bg) < lum(ink) ? ink : bg;
    const deep = mix(dark, [0, 0, 0], 0.45);
    const loud = lum(accent) < 0.28 ? mix(accent, [255, 255, 255], 0.55) : accent;
    ground = css(deep);
    sun = css(loud);
    palette = [css(loud), css(light), css(mix(loud, light, 0.5)), css(mix(lum(surface) > 0.4 ? surface : light, loud, 0.25)), css(mix(loud, deep, 0.35))];
    root.style.background = `radial-gradient(120% 90% at 50% 38%, ${css(mix(deep, loud, 0.16))}, ${ground} 70%)`;

    // The whole glyph is one seed, however many paths it was drawn with.
    const whole = new Path2D();
    const parts = [...root.querySelectorAll<SVGPathElement>('.sky__glyph path[d]')];
    for (const part of parts) whole.addPath(new Path2D(part.getAttribute('d')!));
    glyphs = [parts.length ? whole : new Path2D('M12 2C7 6 5 10 5 14a7 7 0 0 0 14 0c0-4-2-8-7-12Z')];
  };

  const size = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = root.clientWidth;
    h = root.clientHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  /* --- drawing ---------------------------------------------------------------- */

  const ease = (t: number) => 1 - Math.pow(1 - t, 3);

  const draw = (time: number) => {
    const t = time / 1000;
    const o = ease(shown);
    ctx.clearRect(0, 0, w, h);

    const cx = w / 2 + mx * 18;
    const cy = h * 0.44 + my * 14;
    const reach = Math.hypot(w, h) * 0.62;
    const count = Math.min(1500, Math.round((w * h) / 620));
    const spread = reach / Math.sqrt(count);
    // The twirl: the head turns slowly, and the inner seeds run ahead of the
    // outer ones — further ahead the harder the pull, then easing back.
    const turn = t * 0.09 + o * 1.6;
    const wind = (1 - o) * 5 + Math.sin(t * 0.35) * 0.3;
    const shades = palette.length;

    for (let i = count; i >= 1; i--) {
      const k = i / count;
      const r = spread * Math.sqrt(i) * (0.2 + 0.8 * o);
      const a = i * GOLDEN + turn + wind * (1 - Math.sqrt(k));
      const x = cx + Math.cos(a) * r;
      const y = cy + Math.sin(a) * r * 0.94;
      if (x < -60 || y < -60 || x > w + 60 || y > h + 60) continue;
      // Seeds open from the centre outward, and each breathes a little.
      const born = Math.min(1, Math.max(0, o * 1.5 - k * 0.5) * 2);
      if (born <= 0) continue;
      // Sized to the gap between neighbours, so the head reads as packed.
      const s = (spread / 24) * (0.95 + k * 0.8) * born * (1 + 0.07 * Math.sin(t * 1.3 + i));
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(a + Math.PI / 2 + Math.sin(t * 0.6 + i * 0.37) * 0.2);
      ctx.scale(s, s);
      ctx.translate(-12, -12);
      // Thin out towards the foot of the screen, where the words stand.
      const foot = Math.min(1, Math.max(0, (y - h * 0.6) / (h * 0.26)));
      ctx.globalAlpha = (0.5 + 0.5 * (1 - k * 0.4)) * born * (1 - foot * foot * (3 - 2 * foot) * 0.9);
      // Colour runs along the thirteen spiral arms a seed head really has.
      ctx.fillStyle = palette[Math.floor(((i % 13) / 13) * shades)];
      ctx.fill(glyphs[i % glyphs.length]);
      ctx.restore();
    }

    // The sun at the heart of it: a disc and a ring of rays, turning the other way.
    const R = Math.min(w, h) * 0.085 * (0.4 + 0.6 * o);
    ctx.globalAlpha = Math.min(1, o * 1.4);
    ctx.fillStyle = ground;
    ctx.beginPath();
    ctx.arc(cx, cy, R * 1.75, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = sun;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(-t * 0.25 - o * 2);
    for (let i = 0; i < 12; i++) {
      ctx.rotate(Math.PI / 6);
      ctx.beginPath();
      ctx.roundRect(-R * 0.09, -R * 1.62, R * 0.18, R * 0.42, R * 0.09);
      ctx.fill();
    }
    ctx.restore();
    ctx.beginPath();
    ctx.arc(cx, cy, R * (1 + 0.03 * Math.sin(t * 2)), 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
  };

  /* --- the loop ------------------------------------------------------------------ */

  const tick = (time: number) => {
    // Not opened, and the wheel has gone quiet: the pull lets go.
    if (!open && time - lastWheel > 260) pull *= 0.86;
    if (pull < 0.002 && !open) pull = 0;
    const target = open ? 1 : pull;
    shown += (target - shown) * (open ? 0.07 : 0.2);

    root.style.setProperty('--open', (open ? ease(shown) : shown * 0.38).toFixed(4));
    root.style.setProperty('--said', Math.max(0, (shown - 0.82) / 0.18).toFixed(3));
    draw(time);

    if (!open && pull === 0 && shown < 0.003) {
      shown = 0;
      running = false;
      root.classList.remove('is-awake');
      root.style.setProperty('--open', '0');
      return;
    }
    requestAnimationFrame(tick);
  };

  const wake = () => {
    if (running) return;
    running = true;
    learn();
    size();
    root.classList.add('is-awake');
    requestAnimationFrame(tick);
  };

  const setOpen = (next: boolean) => {
    if (open === next) return;
    open = next;
    root.classList.toggle('is-open', open);
    document.documentElement.classList.toggle('sky-open', open);
    if (open) lenis?.stop();
    else {
      pull = 0;
      lenis?.start();
    }
    wake();
  };

  /* --- input ------------------------------------------------------------------------ */

  window.addEventListener(
    'scroll',
    () => {
      if (window.scrollY > 0) atTopSince = Infinity;
      else if (atTopSince === Infinity) atTopSince = performance.now();
    },
    { passive: true },
  );

  window.addEventListener(
    'wheel',
    (e) => {
      // Not while the opening screen is still up.
      if (document.documentElement.classList.contains('intro')) return;
      const now = performance.now();
      if (open) {
        e.preventDefault();
        // A short grace after opening, so the pull's own momentum does not close it.
        if (e.deltaY > 4 && now - lastWheel > 0 && shown > 0.6) setOpen(false);
        if (e.deltaY < 0) lastWheel = now;
        return;
      }
      if (e.ctrlKey || e.deltaY >= 0 || window.scrollY > 0) return;
      // Arriving at the top is not a pull: the scroll that brought us here has
      // to finish first.
      if (now - atTopSince < 280) return;
      lastWheel = now;
      pull = Math.min(1, pull + Math.min(120, -e.deltaY) / 800);
      wake();
      if (pull > 0.6) setOpen(true);
    },
    { passive: false },
  );

  root.addEventListener('click', () => setOpen(false));
  window.addEventListener('keydown', (e) => {
    if (open && ['Escape', 'ArrowDown', 'PageDown', ' ', 'End'].includes(e.key)) {
      e.preventDefault();
      setOpen(false);
    }
  });
  root.addEventListener('pointermove', (e) => {
    mx = (e.clientX / w) * 2 - 1;
    my = (e.clientY / h) * 2 - 1;
  });
  window.addEventListener('resize', () => running && size(), { passive: true });
}
