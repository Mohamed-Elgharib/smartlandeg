/**
 * Lifts each product off the shared brand backdrop (the green M and the sun
 * disc) so it can stand inside its own illustrated world on the product page.
 *
 *   node scripts/cutout-products.mjs            # every pack shot
 *   node scripts/cutout-products.mjs portam     # only slugs starting "portam"
 *
 * Reads  src/assets/products/<slug>.(png|jpg)
 * Writes src/assets/products-cut/<slug>.png   (trimmed, transparent)
 *
 * PNG sources are easy: two perfectly flat backdrop colours on transparency,
 * which key out exactly.
 *
 * JPEG sources cannot be keyed cleanly: a small product on a white ground, with
 * compression noise, a cast shadow, and colour from the backdrop bleeding two
 * pixels into every edge. Keying them gives a ragged outline with an orange or
 * white fringe. So a JPEG is cut to a silhouette that is known in advance:
 *
 *   - the litre jug is the same 3D mock-up in every shot, so its outline is
 *     taken from a PNG jug (which keys exactly) and fitted to the photo;
 *   - everything else has its outline drawn by hand, once, in
 *     scripts/cutout-shapes/<slug>.svg — one filled <path> in the photo's own
 *     pixel coordinates (viewBox 0 0 910 550). Open it over the photo in any
 *     vector editor to adjust it.
 *
 * The photo is then enlarged 2x under that crisp outline, and the outermost
 * pixels are repainted from just inside the product, which removes the fringe.
 *
 * After adding or replacing a pack shot, run this and LOOK at the result:
 *
 *   node scripts/cutout-check.mjs <slug>     # outline over the photo + the cut-out
 *
 * If a cut-out comes out wrong, delete it: the page falls back to showing the
 * original shot as a sticker card. A transparent PNG source always cuts cleanest.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(root, 'src/assets/products');
const OUT = path.join(root, 'src/assets/products-cut');
const only = process.argv[2];

/** The two flat backdrop colours. */
const GREEN = [15, 90, 50];
const ORANGE = [227, 161, 57];

const PNG = {
  colour: 5, // how far a pixel may stray from a backdrop colour
  seam: 14, // …and from the line between two of them (anti-aliased edges)
  flatArea: 250, // an enclosed flat patch this large is backdrop seen through a handle
  island: 1500, // leftovers smaller than this are specks, not product
  open: 0,
  shrink: 1, // peel the outermost pixel ring, where the backdrop's colour bleeds in
  shadow: null,
};

const JPEG = {
  colour: 22,
  white: 5,
  seam: 18,
  flatArea: 400,
  island: 2500,
  open: 2, // erase whiskers left along the backdrop's own edges
  shrink: 0,
  /** Cast shadow: light, colourless, and changing by at most `step` per pixel. */
  shadow: { min: 228, step: 1 },
  foot: true, // trim what pokes out sideways at floor level: the last sliver of shadow
};

/** A white tub on a white ground: only clear the shadow beside its base. */
const TUB = { shadow: { min: 150, step: 8, fromX: 0.655, fromY: 0.8 }, mirror: true };

const TUNING = {
  'gelatan-10-40-5': TUB,
  'mirabelli-12-12-44': TUB,
  'mirabelli-24-24-24': TUB,
  // Grey studio ground instead of white; the shadow pass eats the bottle neck.
  'tentorium-potassium': { shadow: null },
  // A small vial low on the M: more backdrop green survives JPEG compression.
  jewel: { colour: 30, shadow: { min: 215, step: 2 } },
  // White jugs whose base the shadow pass would otherwise eat into.
  'cortices-cu': { shadow: { min: 228, step: 1, spareBase: true } },
  salutem: { shadow: { min: 228, step: 1, spareBase: true } },
  smartfruits: { shadow: { min: 228, step: 1, spareBase: true } },
};

const dist2 = (r, g, b, c) => (r - c[0]) ** 2 + (g - c[1]) ** 2 + (b - c[2]) ** 2;

function segmentDist2(r, g, b, a, c) {
  const v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
  const w = [r - a[0], g - a[1], b - a[2]];
  const len = v[0] ** 2 + v[1] ** 2 + v[2] ** 2 || 1;
  const t = Math.max(0, Math.min(1, (w[0] * v[0] + w[1] * v[1] + w[2] * v[2]) / len));
  return (w[0] - t * v[0]) ** 2 + (w[1] - t * v[1]) ** 2 + (w[2] - t * v[2]) ** 2;
}

/** Keys the backdrop out. Returns the photo and what was removed from it. */
async function key(file) {
  const slug = file.replace(/\.\w+$/, '');
  const isJpeg = /\.jpe?g$/.test(file);
  const opt = { ...(isJpeg ? JPEG : PNG), ...TUNING[slug] };

  const { data, info } = await sharp(path.join(SRC, file)).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const W = info.width;
  const H = info.height;
  const N = W * H;
  const rgb = (i) => [data[i * 4], data[i * 4 + 1], data[i * 4 + 2]];
  const neighbours = (p) => {
    const x = p % W;
    const y = (p / W) | 0;
    return [x > 0 ? p - 1 : -1, x < W - 1 ? p + 1 : -1, y > 0 ? p - W : -1, y < H - 1 ? p + W : -1];
  };

  // A JPEG's disc is a shade off the brand orange, and its ground is whatever
  // the corner pixel says. Sample both from where they always are.
  const ground = rgb(W + 1);
  const disc = isJpeg
    ? [0, 1, 2].map((k) =>
        [[0.33, 0.3], [0.67, 0.3], [0.35, 0.22], [0.65, 0.22], [0.31, 0.38]]
          .map(([fx, fy]) => rgb(Math.floor(H * fy) * W + Math.floor(W * fx))[k])
          .sort((a, b) => a - b)[2],
      )
    : ORANGE;
  const backdrop = isJpeg ? [GREEN, disc, ground] : [GREEN, ORANGE];

  // 1 = empty ground (transparent, or the JPEG's white), 2 = flat backdrop colour.
  const cls = new Uint8Array(N);
  for (let i = 0; i < N; i++) {
    const [r, g, b] = rgb(i);
    if (data[i * 4 + 3] < 16) cls[i] = 1;
    else if (dist2(r, g, b, GREEN) < opt.colour ** 2 || dist2(r, g, b, disc) < opt.colour ** 2) cls[i] = 2;
    else if (isJpeg && dist2(r, g, b, ground) < opt.white ** 2) cls[i] = 1;
  }

  // A backdrop region goes if it reaches the frame, or if it is a large flat
  // patch (the gap inside a bottle handle shows the backdrop through it).
  const seen = new Uint8Array(N);
  const removed = new Uint8Array(N);
  const stack = [];
  for (let s = 0; s < N; s++) {
    if (!cls[s] || seen[s]) continue;
    const members = [];
    let touchesFrame = false;
    let flat = 0;
    seen[s] = 1;
    stack.push(s);
    while (stack.length) {
      const p = stack.pop();
      members.push(p);
      if (cls[p] === 2) flat++;
      const x = p % W;
      const y = (p / W) | 0;
      if (x === 0 || y === 0 || x === W - 1 || y === H - 1) touchesFrame = true;
      for (const q of neighbours(p)) {
        if (q >= 0 && cls[q] && !seen[q]) {
          seen[q] = 1;
          stack.push(q);
        }
      }
    }
    if (touchesFrame || flat >= opt.flatArea) for (const p of members) removed[p] = 1;
  }

  // Eat the anti-aliased seam: pixels right beside a removed one whose colour
  // is a blend of two backdrop colours (or that are half-transparent).
  for (let pass = 0; pass < (isJpeg ? 4 : 3); pass++) {
    const add = [];
    for (let i = 0; i < N; i++) {
      if (removed[i] || !neighbours(i).some((q) => q >= 0 && removed[q])) continue;
      if (data[i * 4 + 3] < 200) {
        add.push(i);
        continue;
      }
      const [r, g, b] = rgb(i);
      let blend = false;
      for (let u = 0; u < backdrop.length && !blend; u++) {
        for (let v = u + 1; v < backdrop.length; v++) {
          if (segmentDist2(r, g, b, backdrop[u], backdrop[v]) < opt.seam ** 2) {
            blend = true;
            break;
          }
        }
      }
      if (blend) add.push(i);
    }
    for (const i of add) removed[i] = 1;
  }

  /** Where the kept silhouette starts and ends on every row, and overall. */
  const measure = () => {
    const left = new Int32Array(H).fill(-1);
    const right = new Int32Array(H).fill(-1);
    let top = -1;
    let bottom = -1;
    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        if (removed[y * W + x]) continue;
        if (left[y] < 0) left[y] = x;
        right[y] = x;
      }
      if (left[y] >= 0) {
        if (top < 0) top = y;
        bottom = y;
      }
    }
    const row = (f) => Math.round(top + (bottom - top) * f);
    // The body: the widest the product gets between its shoulders and its base.
    let min = W;
    let max = 0;
    for (let y = row(0.45); y <= row(0.85); y++) {
      if (left[y] < 0) continue;
      min = Math.min(min, left[y]);
      max = Math.max(max, right[y]);
    }
    return { left, right, bottom, row, min, max };
  };

  // The cast shadow: spread outward from what is already gone, through pixels
  // that are light and colourless, for as long as the tone changes smoothly. A
  // product edge is a jump in tone, so the spread stops there.
  if (opt.shadow) {
    const { min, step, fromX = 0, fromY = 0, spareBase = false } = opt.shadow;
    // A white jug's base is as light and as even as the shadow beside it. The
    // shadow falls to the side, so directly under the body the spread is barred.
    const body = spareBase ? measure() : null;
    const spared = (q) => body && q % W >= body.min && q % W <= body.max && ((q / W) | 0) >= body.row(0.8);
    const tone = (i) => (data[i * 4] * 3 + data[i * 4 + 1] * 6 + data[i * 4 + 2]) / 10;
    const colourless = (i) => {
      const [r, g, b] = rgb(i);
      return Math.min(r, g, b) > min && Math.max(r, g, b) - Math.min(r, g, b) < 12;
    };
    const queue = [];
    for (let i = 0; i < N; i++) if (removed[i]) queue.push(i);
    while (queue.length) {
      const p = queue.pop();
      for (const q of neighbours(p)) {
        if (q < 0 || removed[q] || !colourless(q)) continue;
        if (q % W < fromX * W || ((q / W) | 0) < fromY * H || spared(q)) continue;
        if (Math.abs(tone(q) - tone(p)) <= step) {
          removed[q] = 1;
          queue.push(q);
        }
      }
    }
  }

  // Morphology on the kept mask: `open` drops anything thinner than 2r+1 px,
  // `shrink` peels that many pixels off the whole outline.
  const erode = (r) => {
    const next = new Uint8Array(N);
    for (let i = 0; i < N; i++) {
      if (removed[i]) {
        next[i] = 1;
        continue;
      }
      const x = i % W;
      const y = (i / W) | 0;
      search: for (let dy = -r; dy <= r; dy++) {
        for (let dx = -r; dx <= r; dx++) {
          const xx = x + dx;
          const yy = y + dy;
          if (xx < 0 || yy < 0 || xx >= W || yy >= H || removed[yy * W + xx]) {
            next[i] = 1;
            break search;
          }
        }
      }
    }
    return next;
  };
  if (opt.open) {
    const eroded = erode(opt.open);
    const grown = new Uint8Array(N);
    for (let i = 0; i < N; i++) {
      if (eroded[i]) continue;
      const x = i % W;
      const y = (i / W) | 0;
      for (let dy = -opt.open; dy <= opt.open; dy++) {
        for (let dx = -opt.open; dx <= opt.open; dx++) {
          const xx = x + dx;
          const yy = y + dy;
          if (xx >= 0 && yy >= 0 && xx < W && yy < H) grown[yy * W + xx] = 1;
        }
      }
    }
    for (let i = 0; i < N; i++) if (!grown[i]) removed[i] = 1;
  }
  if (opt.shrink) removed.set(erode(opt.shrink));

  // Drop stray islands.
  const kept = new Uint8Array(N);
  for (let s = 0; s < N; s++) {
    if (removed[s] || kept[s]) continue;
    const members = [];
    kept[s] = 1;
    stack.push(s);
    while (stack.length) {
      const p = stack.pop();
      members.push(p);
      for (const q of neighbours(p)) {
        if (q >= 0 && !removed[q] && !kept[q]) {
          kept[q] = 1;
          stack.push(q);
        }
      }
    }
    if (members.length < opt.island) for (const p of members) removed[p] = 1;
  }

  // Floor level. The shadow pass leaves a sliver where the shadow is darkest,
  // right against the base, and it always pokes out sideways past the product.
  // So below the body, nothing may be wider than the body itself. A tub's base
  // is lit from the left and symmetric, so its right corner — where shadow and
  // white plastic cannot be told apart — is redrawn as the mirror of its left.
  if (opt.foot || opt.mirror) {
    const { left, bottom, row, min, max } = measure();
    if (opt.mirror) {
      let axis = 0;
      let rows = 0;
      for (let y = row(0.3); y <= row(0.6); y++) {
        axis += (left[y] + right[y]) / 2;
        rows++;
      }
      axis /= rows;
      for (let y = row(0.7); y <= bottom; y++) {
        const edge = Math.round(2 * axis - left[y]);
        for (let x = Math.ceil(axis); x < W; x++) removed[y * W + x] = x > edge ? 1 : 0;
      }
    } else {
      for (let y = row(0.85) + 1; y <= bottom; y++) {
        for (let x = 0; x < W; x++) if (x < min || x > max) removed[y * W + x] = 1;
      }
    }
  }

  return { slug, data, W, H, N, removed };
}

/** A keyed shot as RGBA in its own frame, the edge feathered by half a pixel. */
async function matte(file) {
  const { slug, data, W, H, N, removed } = await key(file);

  const hard = Buffer.alloc(N);
  for (let i = 0; i < N; i++) hard[i] = removed[i] ? 0 : 255;
  const soft = await sharp(hard, { raw: { width: W, height: H, channels: 1 } })
    .blur(0.8)
    .extractChannel(0)
    .raw()
    .toBuffer();
  if (soft.length !== N) throw new Error(`${file}: unexpected mask shape`);

  const rgba = Buffer.from(data);
  for (let i = 0; i < N; i++) {
    rgba[i * 4 + 3] = hard[i] === 0 || soft[i] < 128 ? 0 : Math.min(255, (soft[i] - 128) * 2);
  }
  return { slug, rgba, W, H, N };
}

const write = async (rgba, W, H, slug) => {
  const out = await sharp(rgba, { raw: { width: W, height: H, channels: 4 } })
    .trim({ threshold: 1 })
    .png({ compressionLevel: 9 })
    .toFile(path.join(OUT, `${slug}.png`));
  return `${out.width}x${out.height}`;
};

/** A keyed PNG: feather the edge, trim, write. */
async function cut(file) {
  const { slug, rgba, W, H } = await matte(file);
  return write(rgba, W, H, slug);
}

/* --- JPEG pack shots: a known outline, not a keyed one ---------------------- */

const SHAPES = path.join(root, 'scripts/cutout-shapes');
const SCALE = 2;

/**
 * The litre jug, photographed as a JPEG. It is the same 3D mock-up, in the same
 * pose, as every PNG jug — and the photos carry a sharpening halo all round the
 * plastic. So the jug itself is taken from a PNG source, which keys exactly,
 * and only the label is taken from the photo.
 */
const JUGS = ['acthio-phos', 'cortices-cu', 'salutem', 'scobment', 'smartfruits', 'tentorium-potassium'];
const JUG_MODEL = 'acthio.png';
/** The band of the model the label wraps, in the model's own pixels: [x, top, bottom]. */
const JUG_LABEL = [
  [300, 315, 523],
  [348, 311, 521],
  [600, 326, 517],
];

let jugModel;
async function jug() {
  if (jugModel) return jugModel;
  const { rgba, W, H } = await matte(JUG_MODEL);
  let x0 = W, y0 = H, x1 = 0, y1 = 0;
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      if (rgba[(y * W + x) * 4 + 3] < 128) continue;
      x0 = Math.min(x0, x); x1 = Math.max(x1, x);
      y0 = Math.min(y0, y); y1 = Math.max(y1, y);
    }
  }
  const w = x1 - x0 + 1;
  const h = y1 - y0 + 1;
  const mask = Buffer.alloc(w * h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) mask[y * w + x] = rgba[((y + y0) * W + x + x0) * 4 + 3];
  return (jugModel = { rgba, W, H, mask, w, h, x0, y0 });
}

const scaled = (model, w, h) =>
  sharp(model.mask, { raw: { width: model.w, height: model.h, channels: 1 } })
    .resize(w, h, { fit: 'fill', kernel: 'cubic' })
    .extractChannel(0)
    .raw()
    .toBuffer();

/**
 * Where the jug stands in a photo: the size and position at which the model's
 * outline agrees best with the rough keyed mask. The keyed mask is wrong at the
 * edges but right in bulk, which is all a fit needs. Returns the scale from
 * model pixels to photo pixels and the photo position of the model's box.
 */
async function fitJug(file) {
  const { W, H, removed: raw } = await key(file);
  const model = await jug();
  // The halo keys as product; peel it so it does not inflate the fit.
  const removed = Uint8Array.from(raw);
  for (let i = 0; i < raw.length; i++) {
    if (raw[i]) continue;
    const x = i % W, y = (i / W) | 0;
    if (x === 0 || y === 0 || x === W - 1 || y === H - 1 || raw[i - 1] || raw[i + 1] || raw[i - W] || raw[i + W]) removed[i] = 1;
  }
  let x0 = W, y0 = H, x1 = 0;
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      if (removed[y * W + x]) continue;
      x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y);
    }
  }
  const guess = (x1 - x0 + 1) / model.w;
  let best = { score: -1 };
  const tryAt = async (s, range, step, cx, cy) => {
    const w = Math.round(model.w * s);
    const h = Math.round(model.h * s);
    const m = await scaled(model, w, h);
    for (let ty = cy - range; ty <= cy + range; ty += step) {
      for (let tx = cx - range; tx <= cx + range; tx += step) {
        let both = 0, either = 0;
        for (let y = 0; y < H; y += 2) {
          for (let x = 0; x < W; x += 2) {
            const mx = x - tx, my = y - ty;
            const a = mx >= 0 && my >= 0 && mx < w && my < h && m[my * w + mx] > 127;
            const b = !removed[y * W + x];
            if (a && b) both++;
            if (a || b) either++;
          }
        }
        const score = both / either;
        if (score > best.score) best = { score, s: w / model.w, tx, ty };
      }
    }
  };
  for (let k = -8; k <= 8; k++) await tryAt(guess * (1 + k * 0.01), 12, 3, x0, y0);
  const coarse = best;
  for (let k = -4; k <= 4; k++) await tryAt(coarse.s * (1 + k * 0.0025), 3, 1, coarse.tx, coarse.ty);
  return best;
}

/** The model jug with this photo's label laid into it, at the model's size. */
async function cutJug(file) {
  const slug = file.replace(/\.\w+$/, '');
  const model = await jug();
  const fit = await fitJug(file);
  const { W, H } = model;

  // The photo, resampled into the model's frame.
  const meta = await sharp(path.join(SRC, file)).metadata();
  const pw = Math.round(meta.width / fit.s);
  const ph = Math.round(meta.height / fit.s);
  const photo = await sharp(path.join(SRC, file)).removeAlpha().resize(pw, ph, { fit: 'fill', kernel: 'lanczos3' }).raw().toBuffer();
  const ox = Math.round(model.x0 - fit.tx / fit.s);
  const oy = Math.round(model.y0 - fit.ty / fit.s);

  // How much of each pixel is the photo's: 1 inside the label band, 0 outside, a soft seam between.
  const pts = (k) => JUG_LABEL.map((p) => `${p[0]},${p[k]}`);
  const band = await sharp(
    Buffer.from(
      `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><rect width="100%" height="100%" fill="#000"/><polygon fill="#fff" points="${[...pts(1), ...pts(2).reverse()].join(' ')}"/></svg>`,
    ),
  )
    .blur(1)
    .extractChannel(0)
    .raw()
    .toBuffer();

  const out = Buffer.from(model.rgba);
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const i = y * W + x;
      const t = band[i] / 255;
      const px = x - ox, py = y - oy;
      if (!t || out[i * 4 + 3] === 0 || px < 0 || py < 0 || px >= pw || py >= ph) continue;
      const j = (py * pw + px) * 3;
      for (let c = 0; c < 3; c++) out[i * 4 + c] = Math.round(photo[j + c] * t + out[i * 4 + c] * (1 - t));
    }
  }

  // The label's two ends are the jug's own edge, where the photo's ground bleeds
  // in: repaint the outermost pixels of the band from just inside it.
  const DEPTH = 3;
  const inBand = (i) => band[i] > 200 && out[i * 4 + 3] > 0;
  const dist = new Uint8Array(W * H);
  let ring = [];
  for (let i = 0; i < W * H; i++) {
    if (!inBand(i)) continue;
    if ([i - 1, i + 1].some((q) => out[q * 4 + 3] < 255)) { dist[i] = 1; ring.push(i); }
  }
  for (let d = 2; d <= DEPTH + 1; d++) {
    const next = [];
    for (const p of ring) for (const q of [p - 1, p + 1, p - W, p + W]) if (inBand(q) && !dist[q] && out[q * 4 + 3] === 255) { dist[q] = d; next.push(q); }
    ring = next;
  }
  const done = new Uint8Array(W * H);
  for (const p of ring) done[p] = 1;
  while (ring.length) {
    const next = [];
    for (const p of ring) {
      for (const q of [p - 1, p + 1, p - W, p + W]) {
        if (done[q] || !inBand(q) || !(dist[q] && dist[q] <= DEPTH)) continue;
        done[q] = 1;
        for (let c = 0; c < 3; c++) out[q * 4 + c] = out[p * 4 + c];
        next.push(q);
      }
    }
    ring = next;
  }

  return `${await write(out, W, H, slug)}  model jug, label from photo (fit ${(fit.score * 100).toFixed(1)}%)`;
}

/** The silhouette of a hand-outlined JPEG pack shot at SCALE, as one grey channel — or null. */
export async function outline(slug, W, H) {
  const w2 = W * SCALE;
  const h2 = H * SCALE;
  const file = path.join(SHAPES, `${slug}.svg`);
  if (!fs.existsSync(file)) return null;
  // Whatever the file's own colours, the shape is everything that is painted.
  const svg = fs.readFileSync(file, 'utf8').replace(/<svg\b([^>]*)>/, (_, attrs) => {
    const clean = attrs.replace(/\s(width|height)="[^"]*"/g, '');
    return `<svg${clean} width="${w2}" height="${h2}">`;
  });
  const alpha = await sharp(Buffer.from(svg)).resize(w2, h2, { fit: 'fill' }).ensureAlpha().extractChannel(3).raw().toBuffer();
  return { alpha, note: 'drawn outline' };
}

/** Enlarge the photo under its outline and repaint the fringe from inside. */
async function cutShaped(file, shape) {
  const slug = file.replace(/\.\w+$/, '');
  const meta = await sharp(path.join(SRC, file)).metadata();
  const W = meta.width * SCALE;
  const H = meta.height * SCALE;
  const N = W * H;
  const rgb = await sharp(path.join(SRC, file)).removeAlpha().resize(W, H, { kernel: 'lanczos3' }).raw().toBuffer();

  // Pull the edge in by about a pixel: the outline was fitted to a blurred edge.
  const alpha = Buffer.alloc(N);
  for (let i = 0; i < N; i++) alpha[i] = Math.max(0, Math.min(255, (shape.alpha[i] - 120) * 2));

  // Distance (in steps) from each product pixel to the nearest non-product one.
  const DEPTH = 6; // at SCALE 2: three photo pixels, the reach of the JPEG's colour bleed
  const dist = new Uint8Array(N);
  let frontier = [];
  for (let i = 0; i < N; i++) {
    if (alpha[i] === 255) continue;
    const x = i % W, y = (i / W) | 0;
    for (const q of [x > 0 ? i - 1 : -1, x < W - 1 ? i + 1 : -1, y > 0 ? i - W : -1, y < H - 1 ? i + W : -1]) {
      if (q >= 0 && alpha[q] === 255 && !dist[q]) { dist[q] = 1; frontier.push(q); }
    }
  }
  for (let d = 2; d <= DEPTH + 1 && frontier.length; d++) {
    const next = [];
    for (const p of frontier) {
      const x = p % W, y = (p / W) | 0;
      for (const q of [x > 0 ? p - 1 : -1, x < W - 1 ? p + 1 : -1, y > 0 ? p - W : -1, y < H - 1 ? p + W : -1]) {
        if (q >= 0 && alpha[q] === 255 && !dist[q]) { dist[q] = d; next.push(q); }
      }
    }
    frontier = next;
  }
  // `frontier` is now the ring DEPTH+1 deep: clean colour. Grow it back outward,
  // each pixel taking the colour of the clean pixel it was reached from.
  const done = new Uint8Array(N);
  for (let i = 0; i < N; i++) if (alpha[i] === 255 && !dist[i]) done[i] = 1; // deep interior
  for (const p of frontier) done[p] = 1;
  let ring = frontier;
  while (ring.length) {
    const next = [];
    for (const p of ring) {
      const x = p % W, y = (p / W) | 0;
      for (const q of [x > 0 ? p - 1 : -1, x < W - 1 ? p + 1 : -1, y > 0 ? p - W : -1, y < H - 1 ? p + W : -1]) {
        if (q < 0 || done[q] || alpha[q] === 0) continue;
        done[q] = 1;
        rgb[q * 3] = rgb[p * 3];
        rgb[q * 3 + 1] = rgb[p * 3 + 1];
        rgb[q * 3 + 2] = rgb[p * 3 + 2];
        next.push(q);
      }
    }
    ring = next;
  }

  // The repaint leaves streaks at right angles to the edge; a light blur of the
  // repainted band alone hides them without softening the label.
  const soft = await sharp(rgb, { raw: { width: W, height: H, channels: 3 } }).blur(1.2).raw().toBuffer();
  const rgba = Buffer.alloc(N * 4);
  for (let i = 0; i < N; i++) {
    const band = alpha[i] > 0 && (alpha[i] < 255 || (dist[i] > 0 && dist[i] <= DEPTH));
    const from = band ? soft : rgb;
    rgba[i * 4] = from[i * 3];
    rgba[i * 4 + 1] = from[i * 3 + 1];
    rgba[i * 4 + 2] = from[i * 3 + 2];
    rgba[i * 4 + 3] = alpha[i];
  }

  const out = await sharp(rgba, { raw: { width: W, height: H, channels: 4 } })
    .trim({ threshold: 1 })
    .png({ compressionLevel: 9 })
    .toFile(path.join(OUT, `${slug}.png`));
  return `${out.width}x${out.height}  ${shape.note}`;
}

export async function cutFile(file) {
  const slug = file.replace(/\.\w+$/, '');
  if (JUGS.includes(slug)) return cutJug(file);
  if (/\.jpe?g$/.test(file)) {
    const meta = await sharp(path.join(SRC, file)).metadata();
    const shape = await outline(slug, meta.width, meta.height);
    if (shape) return cutShaped(file, shape);
    console.warn(`  ! ${slug}: no outline in scripts/cutout-shapes/, keying it (expect a rough edge)`);
  }
  return cut(file);
}

export const SOURCES = SRC;
export const CUTS = OUT;
export const OUTLINE_SCALE = SCALE;

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  fs.mkdirSync(OUT, { recursive: true });
  const files = fs
    .readdirSync(SRC)
    .filter((f) => /\.(png|jpe?g)$/.test(f) && (!only || f.startsWith(only)))
    .sort();

  for (const file of files) console.log(file.padEnd(28), await cutFile(file));
}
