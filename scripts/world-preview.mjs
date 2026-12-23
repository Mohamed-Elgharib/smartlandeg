/**
 * Renders a world's drawn scenes to a PNG so they can be looked at without
 * running the site — the resting pose, exactly as a visitor who prefers reduced
 * motion sees it.
 *
 *   node scripts/world-preview.mjs aeris-super
 *   node scripts/world-preview.mjs aeris-super --out C:/tmp/previews
 *   node scripts/world-preview.mjs _portam --var sky=#8fd0ff --product portam-20-20-20
 *
 * Writes <out>/<slug>-hero.png and <out>/<slug>-motif.png. Each sheet shows the
 * desktop frame on the left and the phone crop on the right; the hero sheet has
 * the product standing where the page puts it, so you can see what it covers.
 *
 * `--var name=value` fills `{name}` placeholders, for scenes shared by a family
 * and parameterised through props. `--product <slug>` picks whose pack shot
 * stands in the hero (defaults to the world's own slug).
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const slug = args[0];
if (!slug) {
  console.error('Usage: node scripts/world-preview.mjs <slug> [--out dir] [--var name=value] [--product slug]');
  process.exit(1);
}

const option = (name) => {
  const i = args.indexOf(`--${name}`);
  return i > -1 ? args[i + 1] : undefined;
};
const vars = args.flatMap((a, i) => (a === '--var' ? [args[i + 1].split(/=(.*)/s).slice(0, 2)] : []));
const out = option('out') ?? path.join(root, '.world-previews');
const productSlug = option('product') ?? slug;
/** A site page's world (`page-home`): no product stands in its hero. */
const isPage = slug.startsWith('page-');
fs.mkdirSync(out, { recursive: true });

/** Pulls the single root <svg> out of a scene component. */
function readScene(file) {
  let source = fs.readFileSync(file, 'utf8');
  // A thin wrapper around a family scene: follow it.
  const shared = source.match(/from\s+'(\.\.\/_[\w-]+\/\w+\.astro)'/);
  if (!source.includes('<svg') && shared) source = fs.readFileSync(path.resolve(path.dirname(file), shared[1]), 'utf8');

  const start = source.indexOf('<svg');
  const end = source.lastIndexOf('</svg>');
  if (start < 0 || end < 0) throw new Error(`${file}: no <svg> found`);
  let svg = source.slice(start, end + 6);
  for (const [name, value] of vars) svg = svg.replaceAll(`{${name}}`, value);
  if (/\{[a-zA-Z_.]+\}/.test(svg)) console.warn(`  note: unfilled {placeholders} remain — pass --var name=value`);
  if (!svg.includes('xmlns=')) svg = svg.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"');
  return svg;
}

/** The product as the page stages it: 66% of the frame height, 6.5% off the floor. */
async function productLayer(frameW, frameH) {
  const cut = path.join(root, 'src/assets/products-cut', `${productSlug}.png`);
  if (fs.existsSync(cut)) {
    const h = Math.round(frameH * 0.66);
    const img = await sharp(cut).resize({ height: h }).png().toBuffer({ resolveWithObject: true });
    return { input: img.data, left: Math.round((frameW - img.info.width) / 2), top: Math.round(frameH * 0.935 - h) };
  }
  const dir = path.join(root, 'src/assets/products');
  const shot = fs.readdirSync(dir).find((f) => f.replace(/\.\w+$/, '') === productSlug);
  if (!shot) return null;
  // No cut-out: the page pins the original shot up as a white sticker card.
  const w = Math.round(Math.min(frameW * 0.74, 544 * (frameW / 1000)));
  const card = await sharp(path.join(dir, shot))
    .resize({ width: w - 16 })
    .extend({ top: 8, bottom: 8, left: 8, right: 8, background: '#ffffff' })
    .png()
    .toBuffer({ resolveWithObject: true });
  return {
    input: card.data,
    left: Math.round((frameW - card.info.width) / 2),
    top: Math.round(frameH * 0.935 - frameH * 0.04 - card.info.height),
  };
}

/**
 * @param kind      'hero' | 'motif'
 * @param view      the scene's viewBox size
 * @param phoneCrop the part of that viewBox a phone-shaped frame shows
 */
async function sheet(kind, view, phoneCrop, name = kind === 'hero' ? 'Hero' : 'Motif') {
  const file = path.join(root, 'src/worlds', slug, `${name}.astro`);
  if (!fs.existsSync(file)) return console.log(`  ${kind}: no file`);
  const svg = readScene(file);
  // A page's extra scene brings its own frame; a phone shows its middle 60%.
  if (!view) {
    const [, w, h] = svg.match(/viewBox="0 0 (\d+) (\d+)"/) ?? [];
    if (!w) return console.log(`  ${kind}: no viewBox`);
    view = { w: Number(w), h: Number(h) };
    phoneCrop = { x: Math.round(view.w * 0.2), w: Math.round(view.w * 0.6) };
  }

  const scale = 1000 / view.w;
  const full = await sharp(Buffer.from(svg), { density: 96 }).resize(1000, Math.round(view.h * scale), { fit: 'fill' }).png().toBuffer();
  const H = Math.round(view.h * scale);

  const crop = {
    left: Math.round(phoneCrop.x * scale),
    top: 0,
    width: Math.round(phoneCrop.w * scale),
    height: H,
  };
  const phone = await sharp(full).extract(crop).png().toBuffer();

  const layers = [
    { input: full, left: 0, top: 0 },
    { input: phone, left: 1000 + 24, top: 0 },
  ];
  if (kind === 'hero' && !isPage) {
    const desktop = await productLayer(1000, H);
    const mobile = await productLayer(crop.width, H);
    if (desktop) layers.push(desktop);
    if (mobile) layers.push({ ...mobile, left: mobile.left + 1000 + 24 });
  }

  const target = path.join(out, `${slug}-${kind}.png`);
  await sharp({ create: { width: 1000 + 24 + crop.width, height: H, channels: 3, background: '#1c1c1c' } })
    .composite(layers)
    .png()
    .toFile(target);
  console.log(`  ${kind}: ${target}`);
}

console.log(slug);
await sheet('hero', { w: 1600, h: 1000 }, { x: 400, w: 800 });
await sheet('motif', { w: 1600, h: 900 }, { x: 200, w: 1200 });
if (isPage) {
  for (const file of fs.readdirSync(path.join(root, 'src/worlds', slug))) {
    const name = file.replace(/\.astro$/, '');
    if (file.endsWith('.astro') && name !== 'Hero' && name !== 'Motif') await sheet(name.toLowerCase(), null, null, name);
  }
}
