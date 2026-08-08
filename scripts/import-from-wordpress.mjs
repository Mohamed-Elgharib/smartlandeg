  /**
 * One-way content import from the legacy WordPress install.
 *
 *   node scripts/import-from-wordpress.mjs
 *
 * Pulls products, posts and media from the public wp-json REST API, strips the
 * theme's markup cruft, downloads every image, and writes:
 *   src/data/products.json
 *   src/data/posts.json
 *   src/assets/products/*, src/assets/blog/*
 *
 * Safe to re-run: it overwrites the JSON and skips images already on disk.
 * Once the legacy site is retired, delete this script and edit the JSON directly.
 */
import { writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join, extname } from 'node:path';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const API = 'https://smartland.com.eg/wp-json/wp/v2';

const DATA_DIR = join(ROOT, 'src', 'data');
const PRODUCT_IMG_DIR = join(ROOT, 'src', 'assets', 'products');
const BLOG_IMG_DIR = join(ROOT, 'src', 'assets', 'blog');
for (const dir of [DATA_DIR, PRODUCT_IMG_DIR, BLOG_IMG_DIR]) mkdirSync(dir, { recursive: true });

// ---------------------------------------------------------------- helpers ---

const ENTITIES = {
  '&#8211;': '-', '&#8212;': '—', '&#8217;': '’', '&#8216;': '‘',
  '&#8220;': '“', '&#8221;': '”', '&#8230;': '…', '&nbsp;': ' ',
  '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#039;': "'", '&#39;': "'",
};

const decode = (s) =>
  String(s ?? '')
    .replace(/&#?\w+;/g, (m) => ENTITIES[m] ?? (/^&#(\d+);$/.test(m) ? String.fromCharCode(+m.slice(2, -1)) : m))
    .replace(/\s+/g, ' ')
    .trim();

const stripTags = (h) => decode(String(h ?? '').replace(/<[^>]+>/g, ' '));

const slugify = (s) =>
  decode(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

/**
 * Product names were entered inconsistently ("portam 0 - 14 - 48" next to
 * "Portam 17 - 44 - 0"). Capitalise words that are entirely lower-case and
 * leave deliberate capitals alone, so SMARTFRUITS and NPK survive intact.
 * Slugs are lower-cased anyway, so this never moves a URL.
 */
const titleCase = (s) =>
  s.replace(/\b[a-z][a-z0-9-]*/g, (word) => word[0].toUpperCase() + word.slice(1));

async function fetchAll(endpoint) {
  const items = [];
  for (let page = 1; page <= 20; page++) {
    const res = await fetch(`${API}/${endpoint}?per_page=100&page=${page}`);
    if (!res.ok) break;
    const batch = await res.json();
    if (!Array.isArray(batch) || !batch.length) break;
    items.push(...batch);
    if (page >= Number(res.headers.get('x-wp-totalpages') || 1)) break;
  }
  console.log(`  ${endpoint}: ${items.length}`);
  return items;
}

/** The legacy site serves en / ar / fr from one API, distinguished by URL. */
const localeOf = (row) => (/\/ar\//.test(row.link) ? 'ar' : /\/fr\//.test(row.link) ? 'fr' : 'en');
const isEnglish = (row) => localeOf(row) === 'en';

/**
 * The old install has no translation-link field in its REST output, but a
 * translated row reuses the *same* featured image as its original. That makes
 * `featured_media` a reliable join key: it links 50/50 products and 73/77
 * posts. Rows without a featured image simply stay untranslated and fall back
 * to English at render time.
 */
function translationIndex(rows, locale) {
  const byMedia = new Map();
  for (const row of rows) {
    if (localeOf(row) !== locale || !row.featured_media) continue;
    // First writer wins — duplicates here are near-identical drafts.
    if (!byMedia.has(row.featured_media)) byMedia.set(row.featured_media, row);
  }
  return byMedia;
}

async function download(url, dir, basename) {
  if (!url) return null;
  const ext = (extname(new URL(url).pathname) || '.jpg').toLowerCase();
  const file = `${basename}${ext}`;
  const dest = join(dir, file);
  if (existsSync(dest)) return file;
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    await writeFile(dest, Buffer.from(await res.arrayBuffer()));
    return file;
  } catch (err) {
    console.warn(`  ! image failed ${url}: ${err.message}`);
    return null;
  }
}

// -------------------------------------------------------------- taxonomy ---

/** English product_cat term IDs on the legacy site. */
const CATEGORY = {
  397: 'Fertilizers', 392: 'Foliar Fertilizers', 391: 'Liquid Fertilizers',
  390: 'Powder Fertilizers', 388: 'Gel Fertilizers', 393: 'NPK',
  387: 'Super Phosphate', 389: 'Suspensions', 394: 'Pesticides',
};
/** child term -> parent term, so we can pick the most specific category. */
const PARENT_OF = { 392: 397, 391: 392, 390: 392, 388: 397, 393: 397, 387: 397, 389: 397 };

// -------------------------------------------------------- product content ---

/**
 * Which bucket a product heading belongs in, per language. Anything that
 * matches neither is kept as its own titled section — the Arabic pages carry
 * extra ones the English pages never had (application rate, mixability,
 * compatibility), and those are worth keeping.
 */
const HEADINGS = {
  en: {
    components: /component|composition|analysis|content|ingredient/i,
    features: /feature|benefit|advantage|characteristic|propert/i,
  },
  ar: {
    components: /التركيب|التكوين|المكونات/,
    features: /ميزات|مميزات|خصائص|فوائد/,
  },
};

/**
 * Product bodies are `<h3>Heading</h3><ul><li>…</li></ul>` blocks. Split on the
 * headings and sort each list into features / composition.
 */
function parseProductBody(html, locale = 'en') {
  const rules = HEADINGS[locale] ?? HEADINGS.en;
  const features = [];
  const components = [];
  const sections = [];

  for (const chunk of String(html).split(/<h[1-4][^>]*>/i).slice(1)) {
    const m = chunk.match(/^([\s\S]*?)<\/h[1-4]>([\s\S]*)$/i);
    if (!m) continue;
    const heading = stripTags(m[1]).replace(/[:：]\s*$/, '');
    const items = [...m[2].matchAll(/<li[^>]*>([\s\S]*?)<\/li>/gi)].map((x) => stripTags(x[1])).filter(Boolean);
    if (!items.length) continue;

    if (rules.components.test(heading)) components.push(...items);
    else if (rules.features.test(heading)) features.push(...items);
    else sections.push({ heading, items });
  }

  // Some products are a bare <ul> with no heading at all.
  if (!features.length && !components.length && !sections.length) {
    features.push(...[...String(html).matchAll(/<li[^>]*>([\s\S]*?)<\/li>/gi)].map((x) => stripTags(x[1])).filter(Boolean));
  }
  return { features, components, sections };
}

/**
 * "Nitrogen: 20%" / "Fe - 0.5 %" / "البوتاسيوم: 20%" -> { label, value }.
 * `\p{L}` rather than `[A-Za-z]` so Arabic element names parse too.
 */
function parseNutrients(components) {
  const out = [];
  for (const line of components) {
    const m = line.match(/^\s*(\p{L}[\p{L}0-9 ()\-\/+.]*?)\s*[:：\-–]\s*([\d.]+)\s*%/u);
    if (m) out.push({ label: m[1].trim().replace(/\s+/g, ' '), value: parseFloat(m[2]) });
  }
  return out;
}

// -------------------------------------------------------------- post body ---

/** Strip the theme's inline styling and empty wrappers, keep the semantics. */
function cleanPostHtml(html) {
  return String(html)
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/\sstyle="[^"]*"/gi, '')
    .replace(/\sclass="[^"]*"/gi, '')
    .replace(/<span[^>]*>|<\/span>/gi, '')
    .replace(/<p>(?:\s|&nbsp;|<br\s*\/?>)*<\/p>/gi, '')
    .replace(/<(\w+)>\s*<\/\1>/gi, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

const readingMinutes = (text) => Math.max(1, Math.round(text.split(/\s+/).length / 200));

// ------------------------------------------------------------------- main ---

console.log('Fetching from WordPress…');
const [rawProducts, rawPosts, rawMedia] = await Promise.all([
  fetchAll('product'), fetchAll('posts'), fetchAll('media'),
]);

const mediaUrl = new Map(rawMedia.map((m) => [m.id, m.source_url]));
const mediaAlt = new Map(rawMedia.map((m) => [m.id, stripTags(m.alt_text)]));

// ---- products -------------------------------------------------------------

console.log('\nProducts…');
const productsAr = {};
const arProductByMedia = translationIndex(rawProducts, 'ar');

const products = [];
for (const row of rawProducts.filter(isEnglish)) {
  const name = titleCase(decode(row.title.rendered));

  // A placeholder tile the old shop used to pad the grid.
  if (/^coming soon$/i.test(name)) continue;

  const { features, components, sections } = parseProductBody(row.content.rendered);
  const termIds = (row.product_cat ?? []).filter((id) => CATEGORY[id]);
  // Most specific term = one that is nobody's parent within this product's set.
  const leaf = termIds.find((id) => !termIds.some((other) => PARENT_OF[other] === id));
  const npk = name.match(/(\d+)\s*-\s*(\d+)\s*-\s*(\d+)/);
  const slug = slugify(name) || String(row.id);

  products.push({
    name,
    slug,
    category: CATEGORY[leaf] ?? CATEGORY[termIds[0]] ?? 'Fertilizers',
    line: termIds.includes(394) ? 'Pesticides' : 'Fertilizers',
    npk: npk ? { n: +npk[1], p: +npk[2], k: +npk[3] } : null,
    features,
    components,
    nutrients: parseNutrients(components),
    sections,
    image: await download(mediaUrl.get(row.featured_media), PRODUCT_IMG_DIR, slug),
    imageAlt: mediaAlt.get(row.featured_media) || `${name} packaging`,
    legacyUrl: row.link,
  });

  // Arabic keeps the English slug, so /ar/products/<slug>/ maps 1:1 to the
  // English route and the language switcher never has to guess.
  const arRow = arProductByMedia.get(row.featured_media);
  if (arRow) {
    const ar = parseProductBody(arRow.content.rendered, 'ar');
    productsAr[slug] = {
      name: decode(arRow.title.rendered),
      features: ar.features,
      components: ar.components,
      nutrients: parseNutrients(ar.components),
      sections: ar.sections,
      legacyUrl: arRow.link,
    };
  }
}
products.sort((a, b) => a.name.localeCompare(b.name));

// ---- posts ----------------------------------------------------------------

console.log('\nPosts…');
/**
 * The legacy install has SEO spam injected into wp_posts. Some of it is
 * machine-spun to dodge keyword filters ("Slots" -> "Ports", "real money" ->
 * "a real income"), so match the spun variants too and scan the whole body
 * rather than just the opening paragraphs.
 */
const SPAM =
  /\b(casinos?|slots?|gambl\w*|betting|bet365|poker|roulette|blackjack|jackpots?|free spins|no deposit|bonus codes?|wager\w*|sportsbook|payday loans?|viagra)\b|\b(mobile|online) ports\b|\ba real income\b/i;

const postsAr = {};
const arPostByMedia = translationIndex(rawPosts, 'ar');

const posts = [];
for (const row of rawPosts.filter(isEnglish)) {
  const title = decode(row.title.rendered);
  const text = stripTags(row.content.rendered);

  if (SPAM.test(title) || SPAM.test(text)) {
    console.log(`  skipped spam: ${title.slice(0, 60)}`);
    continue;
  }
  if (text.length < 200) continue;

  posts.push({
    title,
    slug: row.slug,
    date: row.date.slice(0, 10),
    excerpt: stripTags(row.excerpt.rendered).replace(/\[…\]\s*$/, '').trim() || `${text.slice(0, 180)}…`,
    html: cleanPostHtml(row.content.rendered),
    readingMinutes: readingMinutes(text),
    image: await download(mediaUrl.get(row.featured_media), BLOG_IMG_DIR, row.slug),
    imageAlt: mediaAlt.get(row.featured_media) || title,
  });

  const arRow = arPostByMedia.get(row.featured_media);
  if (arRow) {
    const arText = stripTags(arRow.content.rendered);
    if (arText.length >= 200 && !SPAM.test(arText)) {
      postsAr[row.slug] = {
        title: decode(arRow.title.rendered),
        excerpt: stripTags(arRow.excerpt.rendered).replace(/\[…\]\s*$/, '').trim() || `${arText.slice(0, 180)}…`,
        html: cleanPostHtml(arRow.content.rendered),
        // Arabic runs shorter per word than English; 180 wpm is the usual figure.
        readingMinutes: Math.max(1, Math.round(arText.split(/\s+/).length / 180)),
        legacyUrl: arRow.link,
      };
    }
  }
}
posts.sort((a, b) => b.date.localeCompare(a.date));

// ---- write ----------------------------------------------------------------

writeFileSync(join(DATA_DIR, 'products.json'), `${JSON.stringify(products, null, 2)}\n`);
writeFileSync(join(DATA_DIR, 'posts.json'), `${JSON.stringify(posts, null, 2)}\n`);

// Arabic is stored as an overlay keyed by the English slug: only the fields
// that differ. Category, analysis figures and imagery are shared.
const slugs = new Set(products.map((p) => p.slug));
for (const key of Object.keys(productsAr)) if (!slugs.has(key)) delete productsAr[key];

writeFileSync(join(DATA_DIR, 'products.ar.json'), `${JSON.stringify(productsAr, null, 2)}\n`);
writeFileSync(join(DATA_DIR, 'posts.ar.json'), `${JSON.stringify(postsAr, null, 2)}\n`);

console.log(`\nWrote ${products.length} products, ${posts.length} posts`);
console.log(`Arabic: ${Object.keys(productsAr).length}/${products.length} products, ${Object.keys(postsAr).length}/${posts.length} posts`);
console.log(`Images: ${readdirSync(PRODUCT_IMG_DIR).length} product, ${readdirSync(BLOG_IMG_DIR).length} blog`);

const thin = products.filter((p) => !p.features.length && !p.components.length);
if (thin.length) console.log(`\nProducts with no copy on the legacy site (need text from Smart Land):\n  ${thin.map((p) => p.name).join(', ')}`);

const missingAr = products.filter((p) => !productsAr[p.slug]).map((p) => p.name);
if (missingAr.length) console.log(`\nNo Arabic translation found for:\n  ${missingAr.join(', ')}`);
const missingArPosts = posts.filter((p) => !postsAr[p.slug]).length;
if (missingArPosts) console.log(`${missingArPosts} post(s) have no Arabic version and will fall back to English.`);
