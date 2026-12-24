/**
 * The opening screen: a seed head turning in space while the page loads.
 *
 * Shown once per visit (the inline script in <head> decides, and marks <html>
 * with `intro` and `intro-hold` before first paint). The globe is drawn here on
 * a 2D canvas with its own small 3D projection: 230 discs laid on a sphere in
 * the sunflower's spiral, each one foreshortened by the way it faces, shaded in
 * three flat tones, with a ring of sun-coloured seeds in orbit that pass
 * behind it and in front. No library, no WebGL: about 250 ellipses a frame.
 *
 * The discs land from the crown down as the page loads, so the globe is the
 * progress bar. When the count reaches 100 the sheet lifts off the page like a
 * hill rolling away, `intro-hold` comes off, and `intro:done` tells motion.ts
 * to let the page's own entrances play.
 */
import { lenis } from './motion';

const root = document.documentElement;
const screen = document.querySelector<HTMLElement>('[data-intro]');

if (screen && !root.classList.contains('intro')) screen.remove();
else if (screen) open(screen);

function open(el: HTMLElement) {
  const canvas = el.querySelector('canvas')!;
  const ctx = canvas.getContext('2d')!;
  const count = el.querySelector<HTMLElement>('[data-intro-count]');

  const MIN = 2300; // the least it stays, so it never just flashes by
  const MAX = 6500; // the most it waits for a slow connection
  const N = 230;
  const ORBIT = 20;
  const GOLDEN = Math.PI * (3 - Math.sqrt(5));
  const CAMERA = 4.2; // distance from the globe's centre, in globe radii
  const DISC = 0.108;
  const GREEN = ['#c4e86b', '#62b84a', '#1d7a3c'];
  const SUN = ['#ffd978', '#f7a52c', '#c4641a'];
  const DIMPLE = ['#0f4a2b', '#0b3a21', '#08301b'];
  const LIGHT = [-0.45, 0.65, 0.62].map((v, _, a) => v / Math.hypot(...a));

  // The sphere, from the crown down: the crown is tipped toward the viewer, so
  // the first seeds land where they can be seen and spread to the horizon.
  const seeds = new Float32Array(N * 3);
  const born = new Float64Array(N);
  for (let i = 0; i < N; i++) {
    const y = 1 - (2 * (i + 0.5)) / N;
    const r = Math.sqrt(1 - y * y);
    seeds[i * 3] = Math.cos(i * GOLDEN) * r;
    seeds[i * 3 + 1] = y;
    seeds[i * 3 + 2] = Math.sin(i * GOLDEN) * r;
  }

  let size = 0;
  const fit = () => {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    size = Math.round(canvas.clientWidth * dpr);
    canvas.width = canvas.height = size;
  };
  fit();
  window.addEventListener('resize', fit, { passive: true });

  const t0 = performance.now();
  let loaded = document.readyState === 'complete';
  let hurry = false;
  let shown = 0;
  let full = 0; // when the count reached 100
  let leaving = 0; // when the sheet began to lift
  let raf = 0;
  let last = t0;
  let label = '';

  window.addEventListener('load', () => (loaded = true), { once: true });
  const skip = () => (hurry = true);
  el.addEventListener('click', skip);
  window.addEventListener('keydown', skip, { once: true });
  // The page underneath stays where it is until the sheet has gone.
  el.addEventListener('wheel', (e) => e.preventDefault(), { passive: false });
  lenis?.stop();

  const backOut = (k: number) => 1 + 2.4 * (k - 1) ** 3 + 1.4 * (k - 1) ** 2;

  const draw = (now: number) => {
    const dt = Math.min(64, now - last);
    last = now;
    const age = now - t0;

    // How far along: time, held short of the end until the page has loaded.
    const target = hurry ? 1 : Math.min(age / MIN, loaded || age > MAX ? 1 : 0.9);
    // Eased, but never slower than a steady walk, so it does not crawl to 100.
    const gap = target - shown;
    shown += Math.max(gap * (1 - Math.exp(-dt / (hurry ? 70 : 190))), Math.min(gap, dt / 2200));
    if (shown > 0.995) shown = 1;
    const text = String(Math.round(shown * 100));
    if (count && text !== label) count.textContent = label = text;

    if (shown === 1 && !full) full = now;
    if (full && !leaving && now - full > 380) leave(now);

    const w = size;
    const out = leaving ? Math.min(1, (now - leaving) / 900) : 0;
    const R = w * 0.215 * (0.9 + 0.1 * Math.min(1, age / 600)) * (1 + out * out * 0.35);
    const cx = w / 2;
    const cy = w * 0.47;
    const spin = (age / 1000) * 0.55 + shown * 2.6 + out * 1.2;
    const [ca, sa] = [Math.cos(spin), Math.sin(spin)];
    const [ct, st] = [Math.cos(0.42), Math.sin(0.42)];
    const [cr, sr] = [Math.cos(0.2), Math.sin(0.2)];

    ctx.clearRect(0, 0, w, w);

    // Its shadow on the ground.
    ctx.fillStyle = 'rgb(2 20 11 / 0.42)';
    ctx.beginPath();
    ctx.ellipse(cx, cy + R * 1.62, R * 0.95, R * 0.11, 0, 0, 7);
    ctx.fill();

    // The ring of seeds in orbit: its far half now, its near half last.
    const ring = (front: boolean) => {
      const turn = (age / 1000) * 0.9;
      const live = Math.ceil(ORBIT * Math.min(1, shown * 1.4));
      for (let i = 0; i < live; i++) {
        const a = turn + (i / ORBIT) * Math.PI * 2;
        const rad = 1.62 + (i % 3) * 0.07;
        const x0 = Math.cos(a) * rad;
        const z0 = Math.sin(a) * rad;
        // Tilted the other way from the globe, so the two read as separate.
        const y = -x0 * 0.32 + Math.sin(a * 2 + i) * 0.05;
        const x = x0;
        const z = z0 * 0.96 - 0.1;
        if (z >= 0 !== front) continue;
        const s = CAMERA / (CAMERA - z);
        ctx.fillStyle = i % 4 === 0 ? '#fdf7e6' : i % 2 ? SUN[0] : SUN[1];
        ctx.beginPath();
        ctx.arc(cx + x * R * s, cy - y * R * s, (0.034 + (i % 5) * 0.007) * R * s, 0, 7);
        ctx.fill();
      }
    };
    ring(false);

    // The ball the seeds sit on.
    ctx.fillStyle = '#052616';
    ctx.beginPath();
    ctx.arc(cx, cy, R * 0.985 * (CAMERA / Math.sqrt(CAMERA * CAMERA - 1)), 0, 7);
    ctx.fill();

    const live = Math.ceil(shown * N);
    for (let i = 0; i < N; i++) {
      // A seed not yet landed is a dimple in the ball, so the ball turns in
      // space from the first frame.
      const landed = i < live;
      if (landed && !born[i]) born[i] = now;
      const x0 = seeds[i * 3];
      const y0 = seeds[i * 3 + 1];
      const z0 = seeds[i * 3 + 2];
      // Turn about the upright axis, tip it toward the viewer, lean it a little.
      const x1 = x0 * ca + z0 * sa;
      const z1 = -x0 * sa + z0 * ca;
      const y2 = y0 * ct - z1 * st;
      const z = y0 * st + z1 * ct;
      const x = x1 * cr - y2 * sr;
      const y = x1 * sr + y2 * cr;

      // A disc lies flat on the sphere, so its normal is its own position:
      // how squarely that faces the camera is how round it looks.
      const dx = -x;
      const dy = -y;
      const dz = CAMERA - z;
      const facing = (x * dx + y * dy + z * dz) / Math.hypot(dx, dy, dz);
      if (facing <= 0.02) continue;

      const s = CAMERA / (CAMERA - z);
      const pop = landed ? backOut(Math.min(1, (now - born[i]) / 340)) : 0.82;
      const major = DISC * R * s * pop;
      const lit = x * LIGHT[0] + y * LIGHT[1] + z * LIGHT[2];
      const tone = lit > 0.5 ? 0 : lit > 0.02 ? 1 : 2;
      ctx.fillStyle = landed ? (i % 13 === 0 ? SUN : GREEN)[tone] : DIMPLE[tone];
      ctx.beginPath();
      ctx.ellipse(cx + x * R * s, cy - y * R * s, Math.max(0.5, major * facing), major, Math.atan2(-y, x), 0, 7);
      ctx.fill();
    }

    ring(true);

    if (out < 1) raf = requestAnimationFrame(draw);
  };

  const leave = (now: number) => {
    leaving = now;
    el.classList.add('is-leaving');
    // The page's own entrances start once the sheet is properly moving.
    window.setTimeout(() => {
      root.classList.remove('intro-hold');
      lenis?.start();
      document.dispatchEvent(new Event('intro:done'));
    }, 260);
    window.setTimeout(() => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', fit);
      window.removeEventListener('keydown', skip);
      root.classList.remove('intro');
      el.remove();
    }, 1250);
  };

  raf = requestAnimationFrame(draw);
}
