/**
 * Shows a JPEG pack shot's outline over the photo, and the cut-out it gives.
 *
 *   node scripts/cutout-check.mjs amans          # cuts it, then draws the sheet
 *   node scripts/cutout-check.mjs amans 4        # …at 4x instead of 3x
 *   node scripts/cutout-check.mjs amans 6 340,60,80,70   # …only that part of the photo (x,y,w,h)
 *
 * Writes .world-previews/cut-<slug>.png, three panels side by side:
 *   1  the photo, enlarged, a ruler in photo pixels along the top and left, and
 *      the outline as a thin magenta line — it should run just inside the
 *      product's edge all the way round
 *   2  the cut-out on a loud colour (shows leftover fringe and backdrop)
 *   3  the cut-out on near-black (shows white fringe)
 */
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { cutFile, outline, SOURCES, CUTS, OUTLINE_SCALE } from './cutout-products.mjs';

const slug = process.argv[2];
const zoom = Number(process.argv[3] ?? 3);
if (!slug) throw new Error('usage: node scripts/cutout-check.mjs <slug> [zoom]');
const file = fs.readdirSync(SOURCES).find((f) => f.replace(/\.\w+$/, '') === slug);
if (!file) throw new Error(`no pack shot for ${slug}`);

console.log(file, await cutFile(file));

const meta = await sharp(path.join(SOURCES, file)).metadata();
const shape = await outline(slug, meta.width, meta.height);
if (!shape) throw new Error(`${slug} has no outline (PNG sources are keyed and need none)`);

// The outline's box in photo pixels, with a margin.
const S = OUTLINE_SCALE;
const W2 = meta.width * S;
let x0 = meta.width, y0 = meta.height, x1 = 0, y1 = 0;
for (let i = 0; i < shape.alpha.length; i++) {
  if (shape.alpha[i] < 128) continue;
  const x = (i % W2) / S, y = Math.floor(i / W2) / S;
  x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
}
const M = 14;
x0 = Math.max(0, Math.floor(x0 - M)); y0 = Math.max(0, Math.floor(y0 - M));
x1 = Math.min(meta.width, Math.ceil(x1 + M)); y1 = Math.min(meta.height, Math.ceil(y1 + M));
if (process.argv[4]) {
  const [rx, ry, rw, rh] = process.argv[4].split(',').map(Number);
  x0 = rx; y0 = ry; x1 = Math.min(meta.width, rx + rw); y1 = Math.min(meta.height, ry + rh);
}
const cw = x1 - x0, ch = y1 - y0;
const pw = cw * zoom, ph = ch * zoom;

const photo = await sharp(path.join(SOURCES, file)).extract({ left: x0, top: y0, width: cw, height: ch })
  .resize(pw, ph, { kernel: 'nearest' }).png().toBuffer();

// The outline's edge: where the mask crosses 50%, one pixel wide at this zoom.
const mask = await sharp(shape.alpha, { raw: { width: W2, height: meta.height * S, channels: 1 } })
  .extract({ left: x0 * S, top: y0 * S, width: cw * S, height: ch * S })
  .resize(pw, ph, { kernel: 'cubic' }).extractChannel(0).raw().toBuffer();
const line = Buffer.alloc(pw * ph * 4);
for (let y = 1; y < ph - 1; y++) {
  for (let x = 1; x < pw - 1; x++) {
    const i = y * pw + x;
    const inside = mask[i] > 127;
    if (inside && (mask[i - 1] <= 127 || mask[i + 1] <= 127 || mask[i - pw] <= 127 || mask[i + pw] <= 127)) {
      line.set([255, 0, 255, 255], i * 4);
    }
  }
}

const linePng = await sharp(line, { raw: { width: pw, height: ph, channels: 4 } }).png().toBuffer();

const RULER = 26;
let ticks = '';
for (let x = Math.ceil(x0 / 10) * 10; x <= x1; x += 10) {
  const px = RULER + (x - x0) * zoom;
  const major = x % 50 === 0;
  ticks += `<line x1="${px}" y1="${major ? 0 : RULER - 7}" x2="${px}" y2="${RULER}" stroke="#fff"/>`;
  if (major) ticks += `<text x="${px + 3}" y="12" font-size="11" fill="#fff" font-family="Arial">${x}</text>`;
  ticks += `<line x1="${px}" y1="${RULER}" x2="${px}" y2="${RULER + ph}" stroke="#000" stroke-opacity="${major ? 0.28 : 0.1}"/>`;
}
for (let y = Math.ceil(y0 / 10) * 10; y <= y1; y += 10) {
  const py = RULER + (y - y0) * zoom;
  const major = y % 50 === 0;
  ticks += `<line x1="${major ? 0 : RULER - 7}" y1="${py}" x2="${RULER}" y2="${py}" stroke="#fff"/>`;
  if (major) ticks += `<text x="1" y="${py - 3}" font-size="10" fill="#fff" font-family="Arial">${y}</text>`;
  ticks += `<line x1="${RULER}" y1="${py}" x2="${RULER + pw}" y2="${py}" stroke="#000" stroke-opacity="${major ? 0.28 : 0.1}"/>`;
}

const cutPath = path.join(CUTS, `${slug}.png`);
const fitted = (bg) => sharp(cutPath).resize(pw - 20, ph - 20, { fit: 'inside' }).flatten({ background: bg }).png().toBuffer();
const a = await fitted('#e4007c');
const b = await fitted('#101418');
const am = await sharp(a).metadata();

const GAP = 12;
const totalW = RULER + pw + (pw + GAP) * 2;
const totalH = RULER + ph;
fs.mkdirSync('.world-previews', { recursive: true });
const out = `.world-previews/cut-${slug}.png`;
await sharp({ create: { width: totalW, height: totalH, channels: 3, background: '#333' } })
  .composite([
    { input: photo, left: RULER, top: RULER },
    { input: linePng, left: RULER, top: RULER },
    { input: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${RULER + pw}" height="${totalH}">${ticks}</svg>`), left: 0, top: 0 },
    { input: { create: { width: pw, height: ph, channels: 3, background: '#e4007c' } }, left: RULER + pw + GAP, top: RULER },
    { input: a, left: RULER + pw + GAP + Math.round((pw - am.width) / 2), top: RULER + Math.round((ph - am.height) / 2) },
    { input: { create: { width: pw, height: ph, channels: 3, background: '#101418' } }, left: RULER + pw * 2 + GAP * 2, top: RULER },
    { input: b, left: RULER + pw * 2 + GAP * 2 + Math.round((pw - am.width) / 2), top: RULER + Math.round((ph - am.height) / 2) },
  ])
  .png()
  .toFile(out);
console.log('wrote', out);
