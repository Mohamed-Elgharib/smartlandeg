/**
 * Renders the social preview cards.
 *
 *   node scripts/generate-og-image.mjs
 *
 * Writes public/og-default.png (English) and public/og-ar.png (Arabic). Both
 * carry the same idea as the homepage hero: real products from the range, read
 * as composition data, under the real wordmark.
 *
 * Headline text is set in system fonts and the cards are generated once and
 * committed, so the build never depends on fonts installed on the host.
 */
import sharp from 'sharp';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const products = JSON.parse(readFileSync(join(ROOT, 'src', 'data', 'products.json'), 'utf8'));
const logo = readFileSync(join(ROOT, 'src', 'assets', 'brand', 'smartland-logo-white.png'));

const dominance = (x) => Math.max(x.n, x.p, x.k) - Math.min(x.n, x.p, x.k);
const ladder = products
  .filter((p) => p.npk)
  .sort((a, b) => dominance(b.npk) - dominance(a.npk))
  .slice(0, 5);

// The dark-surface steps from global.css.
const SERIES = ['#199e70', '#3987e5', '#d95926'];
const BAR_W = 470;
const BAR_H = 12;
const GAP = 2;

const escape = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** @param {{rtl:boolean, headline:string[], sub:string[], analysis:string, tail:string}} copy */
function card(copy) {
  const { rtl } = copy;
  // The ladder sits opposite the headline, on the side the language reads from.
  const ladderX = rtl ? 70 : 660;
  const ladderEnd = ladderX + BAR_W;
  /* With direction="rtl", `start` means the right edge and `end` the left, so
     the copy always anchors at `start` and only its x moves. The ladder rows
     hold Latin product names and stay LTR, so they keep the flipped anchors. */
  const textX = rtl ? 1130 : 70;
  const anchor = 'start';
  const nameAnchor = rtl ? 'end' : 'start';
  const valueAnchor = rtl ? 'start' : 'end';
  const nameX = rtl ? ladderEnd : ladderX;
  const valueX = rtl ? ladderX : ladderEnd;

  const rows = ladder
    .map((product, i) => {
      const y = 300 + i * 58;
      const { n, p, k } = product.npk;
      const total = n + p + k;
      const usable = BAR_W - GAP * 2;

      let x = ladderX;
      const segments = [n, p, k]
        .map((value, j) => {
          const width = (value / total) * usable;
          const rect = `<rect x="${x.toFixed(1)}" y="${y + 22}" width="${width.toFixed(1)}" height="${BAR_H}" rx="3" fill="${SERIES[j]}"/>`;
          x += width + GAP;
          return rect;
        })
        .join('');

      return `
    <text x="${nameX}" y="${y + 12}" text-anchor="${nameAnchor}" font-family="Segoe UI, Arial, sans-serif" font-size="19" fill="#e9efeb">${escape(product.name)}</text>
    <text x="${valueX}" y="${y + 12}" text-anchor="${valueAnchor}" font-family="Consolas, monospace" font-size="17" fill="#8ba296">${n}-${p}-${k}</text>
    ${segments}`;
    })
    .join('');

  const headlineFont = rtl
    ? 'Segoe UI, Tahoma, Arial, sans-serif'
    : 'Segoe UI, Arial, sans-serif';

  /* Without an explicit direction the renderer applies the bidi algorithm from
     a neutral base, which throws Arabic sentence-final full stops and leading
     digits to the wrong end of the line. */
  const dir = rtl ? 'direction="rtl"' : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <radialGradient id="glow" cx="${rtl ? '22%' : '78%'}" cy="10%" r="70%">
      <stop offset="0%" stop-color="#143c30"/>
      <stop offset="100%" stop-color="#071a14"/>
    </radialGradient>
  </defs>
  <rect width="1200" height="630" fill="#071a14"/>
  <rect width="1200" height="630" fill="url(#glow)"/>

  <text x="${textX}" y="300" ${dir} text-anchor="${anchor}" font-family="${headlineFont}" font-size="${rtl ? 62 : 72}" font-weight="700" fill="#f1f2ee">${escape(copy.headline[0])}</text>
  <text x="${textX}" y="${rtl ? 380 : 378}" ${dir} text-anchor="${anchor}" font-family="${headlineFont}" font-size="${rtl ? 62 : 72}" font-weight="700" fill="#f1f2ee">${escape(copy.headline[1])}</text>
  <text x="${textX}" y="440" ${dir} text-anchor="${anchor}" font-family="${headlineFont}" font-size="24" fill="#b9c9c0">${escape(copy.sub[0])}</text>
  <text x="${textX}" y="474" ${dir} text-anchor="${anchor}" font-family="${headlineFont}" font-size="24" fill="#b9c9c0">${escape(copy.sub[1])}</text>

  <text x="${rtl ? ladderEnd : ladderX}" y="258" ${dir} text-anchor="start" font-family="${rtl ? headlineFont : 'Consolas, monospace'}" font-size="15" letter-spacing="${rtl ? 0 : 3}" fill="#a8c93b">${escape(copy.analysis)}</text>
  <line x1="${ladderX}" y1="272" x2="${ladderEnd}" y2="272" stroke="#24463a" stroke-width="1"/>
  ${rows}

  <line x1="70" y1="556" x2="1130" y2="556" stroke="#24463a" stroke-width="1"/>
  <text x="${rtl ? 1130 : 70}" y="590" text-anchor="${rtl ? 'end' : 'start'}" font-family="Consolas, monospace" font-size="16" fill="#7b9086">smartland.com.eg</text>
  <text x="${rtl ? 70 : 1130}" y="590" ${dir} text-anchor="end" font-family="${headlineFont}" font-size="16" fill="#7b9086">${escape(copy.tail)}</text>
</svg>`;
}

const LOGO_W = 210;
const logoBuf = await sharp(logo).resize({ width: LOGO_W }).png().toBuffer();
const logoH = Math.round((LOGO_W * 380) / 2224);

async function write(file, copy) {
  const base = Buffer.from(card(copy));
  await sharp(base)
    .composite([{ input: logoBuf, top: 64, left: copy.rtl ? 1200 - 70 - LOGO_W : 70 }])
    .png()
    .toFile(join(ROOT, 'public', file));
  console.log(`Wrote public/${file}`);
}

await write('og-default.png', {
  rtl: false,
  headline: ['Fertilizer built', 'for Egyptian soil.'],
  sub: [`${products.length} specialty fertilizers and crop-protection`, 'products, made in 6th of October City.'],
  analysis: 'GUARANTEED ANALYSIS',
  tail: 'Est. 2018 · Giza, Egypt',
});

await write('og-ar.png', {
  rtl: true,
  headline: ['أسمدة مصنوعة', 'للتربة المصرية.'],
  sub: [`${products.length} منتجًا من الأسمدة المتخصصة`, 'ومنتجات وقاية النبات، تُصنَّع في مصر.'],
  analysis: 'التحليل المضمون',
  tail: 'تأسست 2018 · الجيزة، مصر',
});
