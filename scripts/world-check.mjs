/**
 * Checks product and page worlds against the contract in src/worlds/README.md.
 *
 *   node scripts/world-check.mjs                 # every world
 *   node scripts/world-check.mjs aeris-super …   # just these
 *
 * Exits non-zero on any error. Warnings are worth a look but do not fail.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const WORLDS = path.join(root, 'src/worlds');
const products = JSON.parse(fs.readFileSync(path.join(root, 'src/data/products.json'), 'utf8'));
const slugs = products.map((p) => p.slug);

const SHARED_KEYFRAMES = ['w-bob', 'w-shadow', 'w-arrive', 'w-sticker', 'w-turn', 'w-sway', 'w-drift', 'w-float', 'w-twinkle', 'w-pulse'];
const MAX_SCENE_BYTES = 40_000;

const luminance = (hex) => {
  const h = hex.replace('#', '');
  const full = h.length === 3 ? [...h].map((c) => c + c).join('') : h;
  const [r, g, b] = [0, 2, 4].map((i) => {
    const v = parseInt(full.slice(i, i + 2), 16) / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

function checkScene(slug, kind, problems, warnings) {
  const file = path.join(WORLDS, slug, `${kind}.astro`);
  const label = `${kind}.astro`;
  if (!fs.existsSync(file)) return problems.push(`${label} is missing`);

  let source = fs.readFileSync(file, 'utf8');
  let prefix = `w-${slug}`;
  const shared = source.match(/from\s+'(\.\.\/(_[\w-]+)\/\w+\.astro)'/);
  if (!source.includes('<svg') && shared) {
    source = fs.readFileSync(path.resolve(path.dirname(file), shared[1]), 'utf8');
    prefix = `w-${shared[2].slice(1)}`;
  }

  if (Buffer.byteLength(source) > MAX_SCENE_BYTES) {
    problems.push(`${label} is ${Math.round(Buffer.byteLength(source) / 1000)} kB — it is inlined into every page, keep it under ${MAX_SCENE_BYTES / 1000} kB`);
  }

  const roots = source.match(/<svg[\s>]/g) ?? [];
  if (roots.length !== 1) return problems.push(`${label} must contain exactly one <svg> (found ${roots.length})`);

  const open = source.match(/<svg[^>]*>/)[0];
  // Hero and Motif have fixed frames; a page's extra scenes choose their own.
  if (kind === 'Hero' || kind === 'Motif') {
    const view = kind === 'Hero' ? '0 0 1600 1000' : '0 0 1600 900';
    const fit = kind === 'Hero' ? 'xMidYMax slice' : 'xMidYMid slice';
    if (!open.includes(`viewBox="${view}"`)) problems.push(`${label}: viewBox must be "${view}"`);
    if (!open.includes(`preserveAspectRatio="${fit}"`)) problems.push(`${label}: preserveAspectRatio must be "${fit}"`);
  } else {
    if (!/viewBox="0 0 \d+ \d+"/.test(open)) problems.push(`${label}: the <svg> needs a viewBox starting at 0 0`);
    if (!/preserveAspectRatio="x(Min|Mid|Max)Y(Min|Mid|Max) (slice|meet)"/.test(open)) problems.push(`${label}: the <svg> needs an explicit preserveAspectRatio`);
  }
  if (!open.includes('aria-hidden="true"')) problems.push(`${label}: the <svg> needs aria-hidden="true"`);
  if (!new RegExp(`class="[^"]*\\b${prefix}-${kind.toLowerCase()}\\b`).test(open)) {
    problems.push(`${label}: the <svg> needs class="${prefix}-${kind.toLowerCase()}"`);
  }

  const svg = source.slice(source.indexOf('<svg'), source.lastIndexOf('</svg>') + 6);
  for (const [pattern, why] of [
    [/<text[\s>]/, 'no <text> — words belong to the page, not the drawing'],
    [/<image[\s>]/, 'no <image> — scenes are drawn, not embedded'],
    [/<script[\s>]/, 'no <script>'],
    [/<foreignObject[\s>]/, 'no <foreignObject>'],
    [/https?:\/\/(?!www\.w3\.org)/, 'no external URLs'],
    [/var\(--/, 'no CSS variables inside the <svg> — use literal colours so the preview matches the page'],
    [/<style[\s>]/, 'put the <style is:inline> after the </svg>, not inside it'],
  ]) {
    if (pattern.test(svg)) problems.push(`${label}: ${why}`);
  }

  const idPrefix = `${kind.toLowerCase()}-`;
  for (const [, id] of svg.matchAll(/\sid="([^"]+)"/g)) {
    if (!id.startsWith(idPrefix)) problems.push(`${label}: id "${id}" must start with "${idPrefix}" so the two scenes on a page cannot collide`);
  }

  const styles = [...source.matchAll(/<style([^>]*)>([\s\S]*?)<\/style>/g)];
  if (!styles.length) warnings.push(`${label} has no <style> — a scene with no motion at all?`);
  for (const [, attrs, css] of styles) {
    if (!attrs.includes('is:inline')) problems.push(`${label}: use <style is:inline> — a bundled style would ship on every product page`);
    const bare = css.replace(/\/\*[\s\S]*?\*\//g, '');
    for (const [, name] of bare.matchAll(/@keyframes\s+([\w-]+)/g)) {
      if (!name.startsWith(prefix) && !SHARED_KEYFRAMES.includes(name)) problems.push(`${label}: @keyframes "${name}" must be named "${prefix}-…"`);
    }
    for (const [, name] of bare.matchAll(/animation(?:-name)?\s*:\s*([\w-]+)/g)) {
      if (!name.startsWith(prefix) && !SHARED_KEYFRAMES.includes(name) && !['none', 'inherit', 'var'].includes(name)) {
        problems.push(`${label}: animation "${name}" is neither "${prefix}-…" nor one of the shared keyframes`);
      }
    }
    // Every rule must be scoped to this world's own classes.
    const rules = bare.replace(/@keyframes[^{]+\{(?:[^{}]*\{[^{}]*\})*[^{}]*\}/g, '').replace(/@media[^{]+\{/g, '');
    for (const [, selector] of rules.matchAll(/(?:^|\})\s*([^{}@]+)\{/g)) {
      for (const part of selector.split(',').map((s) => s.trim()).filter(Boolean)) {
        if (!part.startsWith(`.${prefix}`)) problems.push(`${label}: selector "${part}" must start with ".${prefix}"`);
      }
    }
    if (/fill-mode\s*:\s*(forwards|both)|\b(forwards|both)\b\s*[;,}]/.test(bare) && /opacity\s*:\s*0/.test(bare)) {
      warnings.push(`${label}: an animation holds its end state and something fades to 0 — make sure the resting pose is still the whole picture`);
    }
  }
}

function checkWorld(slug) {
  const problems = [];
  const warnings = [];
  const file = path.join(WORLDS, slug, 'world.ts');
  if (!fs.existsSync(file)) return { problems: ['world.ts is missing'], warnings };
  const source = fs.readFileSync(file, 'utf8');

  const colour = (key) => source.match(new RegExp(`\\b${key}:\\s*'(#[0-9a-fA-F]{3,8})'`))?.[1];
  const c = Object.fromEntries(['bg', 'surface', 'ink', 'muted', 'line', 'accent', 'accentInk'].map((k) => [k, colour(k)]));
  for (const [key, value] of Object.entries(c)) if (!value) problems.push(`world.ts: colors.${key} must be a hex colour`);

  if (!problems.length) {
    const need = (a, b, min) => {
      const ratio = contrast(c[a], c[b]);
      if (ratio < min) problems.push(`world.ts: ${a} on ${b} is ${ratio.toFixed(2)}:1, needs ${min}:1`);
    };
    need('ink', 'bg', 4.5);
    need('ink', 'surface', 4.5);
    need('muted', 'bg', 4.5);
    need('muted', 'surface', 4.5);
    need('accentInk', 'accent', 4.5);
    need('accent', 'surface', 3);

    const scheme = source.match(/scheme:\s*'(dark|light)'/)?.[1];
    if (!scheme) problems.push(`world.ts: scheme must be 'dark' or 'light'`);
    else if ((luminance(c.bg) < 0.25) !== (scheme === 'dark')) {
      warnings.push(`world.ts: scheme is '${scheme}' but bg ${c.bg} looks ${luminance(c.bg) < 0.25 ? 'dark' : 'light'} — the header logo follows scheme`);
    }
  }

  if (!/display:\s*'(rounded|serif|grotesk)'/.test(source)) problems.push(`world.ts: display must be 'rounded', 'serif' or 'grotesk'`);

  const glyph = source.match(/glyph:\s*(['"`])([\s\S]*?)\1\s*,/)?.[2];
  if (!glyph) problems.push('world.ts: glyph is missing');
  else {
    if (!glyph.includes('currentColor')) problems.push('world.ts: glyph must be drawn with currentColor');
    if (/#[0-9a-fA-F]{3,8}\b/.test(glyph)) problems.push('world.ts: glyph must not carry fixed colours');
  }

  const words = [...source.matchAll(/text:\s*(['"`])/g)].length;
  if (words > 3) problems.push(`world.ts: at most three label phrases (found ${words})`);

  checkScene(slug, 'Hero', problems, warnings);
  checkScene(slug, 'Motif', problems, warnings);
  // A site page may draw more scenes than the two every world has.
  if (isPage(slug)) {
    for (const file of fs.readdirSync(path.join(WORLDS, slug))) {
      const kind = file.replace(/\.astro$/, '');
      if (!file.endsWith('.astro') || kind === 'Hero' || kind === 'Motif') continue;
      if (!/^[A-Z][A-Za-z0-9]*$/.test(kind)) problems.push(`${file}: name extra scenes in PascalCase (Lab.astro, Road.astro)`);
      else checkScene(slug, kind, problems, warnings);
    }
  }
  return { problems, warnings };
}

/** `page-home`, `page-research`… — the worlds of the site's own pages. */
function isPage(slug) {
  return slug.startsWith('page-');
}

const asked = process.argv.slice(2);
const present = fs.readdirSync(WORLDS, { withFileTypes: true }).filter((d) => d.isDirectory() && !d.name.startsWith('_')).map((d) => d.name);
const targets = asked.length ? asked : present;

let failed = 0;
for (const slug of targets) {
  if (!slugs.includes(slug) && !isPage(slug)) {
    console.log(`✗ ${slug}\n    neither a product slug in src/data/products.json nor a page-<key> world`);
    failed++;
    continue;
  }
  const { problems, warnings } = checkWorld(slug);
  console.log(`${problems.length ? '✗' : '✓'} ${slug}`);
  for (const p of problems) console.log(`    ${p}`);
  for (const w of warnings) console.log(`    (warning) ${w}`);
  if (problems.length) failed++;
}

if (!asked.length) {
  const missing = slugs.filter((s) => !present.includes(s));
  const pages = present.filter(isPage);
  console.log(`\n${present.length - pages.length}/${slugs.length} products have a drawn world; ${pages.length} page world${pages.length === 1 ? '' : 's'}.`);
  if (missing.length) console.log(`Still on the house world: ${missing.join(', ')}`);
}
process.exit(failed ? 1 : 0);
