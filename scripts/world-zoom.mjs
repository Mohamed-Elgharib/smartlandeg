/**
 * Enlarges a pack shot so the label can be read closely before drawing its world.
 *
 *   node scripts/world-zoom.mjs cordis-clara            # the whole product, 3×
 *   node scripts/world-zoom.mjs cordis-clara 0.2 0.5    # 3× starting 20% across, 50% down
 *
 * Writes .world-previews/<slug>-zoom.png. The sources are only 910 px wide, so
 * small print stays soft — if a phrase cannot be read with certainty, leave it
 * out of the world's `words` rather than guess.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const [slug, fx, fy] = process.argv.slice(2);
if (!slug) {
  console.error('Usage: node scripts/world-zoom.mjs <slug> [fromX 0-1] [fromY 0-1]');
  process.exit(1);
}

const dir = path.join(root, 'src/assets/products');
const file = fs.readdirSync(dir).find((f) => f.replace(/\.\w+$/, '') === slug);
if (!file) throw new Error(`No pack shot for "${slug}"`);

const out = path.join(root, '.world-previews');
fs.mkdirSync(out, { recursive: true });
const target = path.join(out, `${slug}-zoom.png`);

const image = sharp(path.join(dir, file));
const { width, height } = await image.metadata();

// Default: the middle of the frame, where the product always stands.
let region = { left: Math.round(width * 0.28), top: 0, width: Math.round(width * 0.44), height };
if (fx !== undefined) {
  const left = Math.round(width * Number(fx));
  const top = Math.round(height * Number(fy ?? 0));
  region = { left, top, width: Math.min(Math.round(width * 0.3), width - left), height: Math.min(Math.round(height * 0.45), height - top) };
}

await image
  .extract(region)
  .resize({ width: region.width * 3, kernel: 'lanczos3' })
  .flatten({ background: '#ffffff' })
  .png()
  .toFile(target);
console.log(target);
