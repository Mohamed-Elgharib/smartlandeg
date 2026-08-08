/**
 * Pulls the official Smart Land logo files out of the legacy media library and
 * derives the favicon + app icons from the mark itself.
 *
 *   node scripts/fetch-brand-assets.mjs
 *
 * Writes:
 *   src/assets/brand/smartland-logo.png        full wordmark, dark green
 *   src/assets/brand/smartland-logo-white.png  full wordmark, white
 *   public/favicon.png / favicon-512.png       the "M + sun" glyph, squared
 *   public/apple-touch-icon.png                the same on the brand green
 *
 * Run once. The outputs are committed, so the build never depends on the old
 * site still being up.
 */
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';
import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const BRAND_DIR = join(ROOT, 'src', 'assets', 'brand');
const PUBLIC_DIR = join(ROOT, 'public');
mkdirSync(BRAND_DIR, { recursive: true });

const SOURCES = {
  'smartland-logo.png': 'https://smartland.com.eg/wp-content/uploads/2020/04/smart-land-logo.png',
  'smartland-logo-white.png': 'https://smartland.com.eg/wp-content/uploads/2020/04/smart-land-logo-white.png',
};

const buffers = {};
for (const [name, url] of Object.entries(SOURCES)) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${name}: HTTP ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  buffers[name] = buf;
  await writeFile(join(BRAND_DIR, name), buf);
  const { width, height } = await sharp(buf).metadata();
  console.log(`  ${name}  ${width}x${height}`);
}

/**
 * The wordmark is 2224x380. The "M" glyph with the orange sun sitting in its
 * valley runs roughly x 175..585 — that glyph alone is the brand mark, and it
 * is what reads at favicon size.
 */
const MARK = { left: 193, top: 0, width: 476, height: 380 };

const transparent = { r: 255, g: 255, b: 255, alpha: 0 };

const markOnLight = await sharp(buffers['smartland-logo.png'])
  .extract(MARK)
  .resize({ width: 408, height: 408, fit: 'contain', background: transparent })
  .extend({ top: 52, bottom: 52, left: 52, right: 52, background: transparent })
  .png()
  .toBuffer();

await sharp(markOnLight).resize(512, 512).toFile(join(PUBLIC_DIR, 'favicon-512.png'));
await sharp(markOnLight).resize(180, 180).toFile(join(PUBLIC_DIR, 'favicon.png'));

// Apple wants an opaque icon; give it the brand green rather than a white box.
await sharp(buffers['smartland-logo-white.png'])
  .extract(MARK)
  .resize({ width: 380, height: 380, fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .extend({ top: 66, bottom: 66, left: 66, right: 66, background: { r: 12, g: 42, b: 33, alpha: 1 } })
  .flatten({ background: { r: 12, g: 42, b: 33 } })
  .resize(180, 180)
  .toFile(join(PUBLIC_DIR, 'apple-touch-icon.png'));

console.log('Wrote favicon.png, favicon-512.png, apple-touch-icon.png');
