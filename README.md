# Smart Land — smartland.com.eg

A rebuild of the Smart Land for Agricultural Development website as a static site:
**Astro 5 + Tailwind 4**, no database, no WordPress, no server to patch.

Trilingual (English, Arabic with full RTL, and French). Every page is pre-rendered
HTML — the whole site is one folder of files you can put on any host.

---

## Quick start

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # -> dist/
npm run preview   # serve dist/ locally
npm run check     # astro check — types across .astro and .ts
```

Node 20+ required (built and tested on Node 22).

---

## What's in it

| Route | Arabic | French | Page |
|---|---|---|---|
| `/` | `/ar/` | `/fr/` | Home |
| `/products/` | `/ar/products/` | `/fr/products/` | Catalogue — 49 products, filter by category, search by name or nutrient |
| `/products/<slug>/` | `/ar/…` | `/fr/…` | Product page with guaranteed analysis |
| `/research/` | `/ar/research/` | `/fr/research/` | R&D — the four laboratories, published papers, team |
| `/services/` | `/ar/services/` | `/fr/services/` | The twelve services, grouped by who buys them |
| `/about/` | `/ar/about/` | `/fr/about/` | History, roadmap, vision, principles |
| `/blog/` | `/ar/blog/` | `/fr/blog/` | 74 field notes, paginated (`/blog/page/2/`) |
| `/blog/<slug>/` | `/ar/…` | `/fr/…` | Article |
| `/careers/` | `/ar/careers/` | `/fr/careers/` | Recruitment |
| `/contact/` | `/ar/contact/` | `/fr/contact/` | Contact details and enquiry form |

412 pages total — 137 per locale. A full build takes about 11 seconds.

**Every locale keeps the English slug** (`/ar/products/portam-20-20-20/`,
`/fr/products/portam-20-20-20/`). That keeps URLs readable, and it means the
language switcher can always map a page to its exact counterpart instead of guessing.

---

## Content

Content lives in JSON. **Edit these to change the site** — no CMS needed:

```
src/data/products.json       49 products: name, category, analysis, features
src/data/products.ar.json    Arabic overlay, keyed by English slug
src/data/posts.json          74 blog posts
src/data/posts.ar.json       Arabic overlay, keyed by English slug
src/assets/products/         product pack shots
src/assets/blog/             article images
src/assets/brand/            the smartland wordmark, dark + white
```

The Arabic files are **overlays**: they carry only the fields that differ (name,
features, composition, body). Category, analysis figures and imagery are shared, so
you never enter an NPK twice. Anything without a translation falls back to English
rather than disappearing.

### Worlds

Every page is themed as a place of its own — a palette, animated cartoon scenes drawn
for it, its own display face — all in one flat, friendly hand taken from the Aeris
Super label. A product page takes its world from the product's label, and the
catalogue card for a product is a window onto the same world. Every other page (home,
catalogue, research, services, about, field notes, careers, contact, the 404) has a
world drawn for its subject. One folder per world:

```
src/worlds/<slug>/world.ts      palette, display face, glyph, words quoted from the label
src/worlds/<slug>/Hero.astro    the scene the product stands in
src/worlds/<slug>/Motif.astro   the label's artwork, redrawn large
src/worlds/page-<key>/          the same three files for a site page, plus extra scenes
src/assets/products-cut/        pack shots lifted off the brand backdrop (generated)
src/styles/world.css            the furniture all worlds share: tiles, masthead, motion
src/scripts/motion.ts           what the page does as it scrolls (see Motion below)
```

`src/worlds/README.md` is the full contract and style brief. A product without a
folder falls back to the house world, so adding a product never breaks the build.

```bash
npm run worlds:check              # contract + colour contrast, every world
npm run worlds:preview -- <slug>  # render a world's scenes to .world-previews/
npm run worlds:cutouts            # regenerate cut-outs after adding a pack shot
```

All 49 pack shots are cut out of the brand backdrop into `src/assets/products-cut/`,
so every product stands inside its own scene. How each is cut depends on its source:

- **Transparent PNG** — keyed exactly. Nothing to do.
- **JPEG of the litre jug** — the photos carry a sharpening halo, so the jug itself is
  taken from a PNG jug (the same 3D mock-up) and only the label comes from the photo.
  Add the slug to `JUGS` in `scripts/cutout-products.mjs`.
- **Any other JPEG** — cut to an outline drawn by hand, once, in
  `scripts/cutout-shapes/<slug>.svg`: one filled path in the photo's own pixel
  coordinates. Open it over the photo in any vector editor to adjust it.

After adding or replacing a pack shot, run `worlds:cutouts`, then
`node scripts/cutout-check.mjs <slug>` to see the outline over the photo and the
result on a light and a dark ground. If a cut-out is missing the page falls back to
pinning the original shot up as a white sticker card.

**Flagships.** `FLAGSHIPS` in `src/lib/products.ts` names the four products the company
leads with (Etrowaj, Jewel, Amans, Aeris Super). They open the catalogue, carry a
mark on their card, and have the home page's stacked showcase to themselves; the
one-line description of each is `home.flagships` in `src/i18n/content.ts`. The
catalogue's category order is `CATEGORY_ORDER` in the same file — the N-P-K blends
come after the specialist lines.

### Motion

The page answers to the scroll. `src/styles/world.css` (the "scroll" section) draws
the resting pose and `src/scripts/motion.ts` moves things off it:

- wheel and trackpad scrolling is smoothed ([Lenis](https://github.com/darkroomengineering/lenis));
  touch scrolling is left native
- tiles (`.reveal`) rise into the grid as they come up from the fold, scrubbed by the
  scroll; a row with `data-delay` becomes a cascade
- every drawn scene slides a little behind its frame, and the product in a hero
  drifts and leans as its tile goes by
- `<ScrollBand>` is a band of giant type that slides sideways and leans into a fast
  scroll; `<PageMast band={[…]}>` puts one under a masthead
- `[data-stack]` (the home page's flagships) piles its cards up under the header
- a hairline over the header shows how far down the page you are
- **the sky above the page** (`src/scripts/sky.ts`): scroll up past the top of any
  page and it opens onto a turning seed-head drawn from that page's own glyph and
  colours. Scroll down, click or press Escape to close it. Wheel and trackpad only.

None of it runs for a visitor who prefers reduced motion, and the page is complete
without JavaScript.

It has to stay cheap, because it runs on every frame of a scroll. `motion.ts` writes
`transform` (in px) straight onto the element that moves rather than setting custom
properties on tiles: a custom property is inherited by every shape of the drawing
inside the tile and re-styles all of them. That one difference took the home page
from about 12 frames a second to a steady 50–60. The note at the top of `motion.ts`
has the rules; keep to them when adding a new effect.

Page copy (headlines, section intros) is in `src/i18n/content.ts`, interface strings
in `src/i18n/ui.ts`, and company facts in `src/config/site.ts`.

**Category keys are English and live in the URL** (`/products/?category=NPK`), so a
shared filter link works in any language; only the label is translated, in the
`categories` map in `src/i18n/content.ts`. Renaming a key therefore breaks existing
links unless you add the old name to `CATEGORY_ALIASES` in `src/lib/products.ts` and
to the matching `aliases` literal in the client script in
`src/pages/[...locale]/products/index.astro`.

The eight `portam` blends were filed under **NBK** on the WordPress site — an Arabic
transliteration artifact, since Arabic has no /p/ and writes P as ب. They are ordinary
N-P-K blends (20-20-20, 10-52-10, 0-14-48), so the category is now **NPK** in all three
languages. `?category=NBK` still resolves, and the old WordPress category URL redirects
to the renamed filter.

### Re-importing from the old WordPress site

```bash
npm run import
```

Pulls products, posts and images from `smartland.com.eg/wp-json` in both languages,
strips the theme's markup, filters injected spam, and rewrites all four JSON files.
Skips images already downloaded.

Translations are matched by shared featured image — the old install has no
translation-link field in its API, but a translated row reuses the same image. That
links **49/49 products and 73/74 posts**. The script prints anything it could not
match.

Once WordPress is switched off, delete `scripts/import-from-wordpress.mjs` and edit
the JSON directly.

> **Re-running the import overwrites hand-corrections.** Eleven products have had their
> records repaired by hand: the importer flattened `components` and `features` into one
> array on Amans, DURITIUM and JEWEL (swallowing a sub-heading as a list item), left the
> English records of Amans, DORE, DURITIUM, JEWEL, nigromate, scobment and tentorium
> empty while the Arabic carried the full analysis, and only parsed the `Label: 12%`
> form — so `Potassium 36%` and `Boron 15%:` stayed unparsed on cortices, eliquare,
> mirum, nigromate-plus and smartfruits. Diff `src/data/products*.json` after any
> re-import rather than committing it blind.

---

### The product page is the world

A product page does not show its scene in a tile. The scene is the page: it
fills the window, fixed, behind everything (`.wstage` in `src/styles/world.css`),
the product stands on its ground (`.wstage__pack`), and the furniture passes
over it. On a wide screen that is the info panel on one side and a column of
cards on the other, with the product in the open strip between them the whole
way down; on a phone, one column with a window in it on the first screen and a
clearing before the closing ask, where the world shows whole again. The
product's name crosses the sky behind it in giant type.

Both layers are fixed, so scrolling repaints neither. `src/scripts/stage.ts`
moves them with one `transform` each: the view closes in as the page goes
down, the product tips against a fast scroll, and the two lean apart under the
pointer. Measured against the tiled page it replaced, a frame costs the same
at rest and while scrolling.

### The opening screen

Once per visit (per browser tab session) the site opens on a loading screen: a
seed head turning in space, drawn on a 2D canvas with its own small 3D
projection in `src/scripts/intro.ts`, with markup and styles in
`src/components/Intro.astro`. The inline script in `Base.astro`'s `<head>`
decides whether a visit sees it and marks `<html>` with `intro` and
`intro-hold` before first paint; it is skipped for reduced motion and without
JavaScript. Add `?intro` to any URL to see it again.

The seeds land as the page loads, the count reaches 100 when `load` has fired
(never sooner than 2.3 s, never later than 6.5 s), then the sheet lifts and
`intro:done` lets the page's own entrances play. A click, a key or Skip ends it
early.

A drawing's endless loops (sways, drifts, turning rays) are not left to the
browser: `motion.ts` keeps them paused and steps them 30 times a second, the
slow ones less often. One moving shape repaints the whole drawing, so this is
what keeps a big scene like the home page's sunrise cheap.

## Languages

English, Arabic and French are all live. The routing comes from
`src/pages/[...locale]/`, so **each page is written once and builds in every enabled
language**.

To add a fourth:

1. Add it to `languages` in `src/i18n/ui.ts` with its `dir`.
2. Fill in a block for it in `src/i18n/ui.ts` (interface strings) and one in
   `src/i18n/content.ts` (page copy).
3. Add the code to `enabledLocales` in `src/i18n/ui.ts`, and to `locales` in
   `astro.config.mjs`.
4. Add an entry to `OG_LOCALES` in `src/layouts/Base.astro` and `DATE_TAGS` in
   `src/lib/posts.ts`.

Routes, the language switcher, `hreflang` tags and the sitemap all read from
`enabledLocales`, so a half-finished locale never ships a broken link. Direction comes
from `languages[locale].dir`; anything RTL gets IBM Plex Sans Arabic and mirrored
layout automatically.

**What French does and does not cover.** The interface and all page copy are French.
Product and article *bodies* are not translated — `getProducts`/`getPosts` have no
`fr` overlay, so those fall back to English while the chrome around them reads French.
That is the same fallback Arabic uses for its one untranslated post, and it is
deliberate: a missing translation shows the English text rather than a blank page. To
translate product copy into French, add `src/data/products.fr.json` keyed by English
slug and register it in the `overlays` map in `src/lib/products.ts`.

The French was translated from the English, unlike the Arabic, which is Smart Land's
own writing. **It should be read by a French speaker before it is promoted.**

---

## Deploying

`npm run build` produces `dist/`, which is the entire site, plus redirect rules for the
old WordPress URLs in both common formats.

### Netlify / Cloudflare Pages (recommended)

- Build command: `npm run build`
- Publish directory: `dist`

`dist/_redirects` is picked up automatically.

### Existing cPanel / Apache hosting

Upload the **contents** of `dist/` to `public_html/`. `dist/.htaccess` is included and
handles the 301s, HTTPS, compression and cache headers.

Back up the WordPress install before you overwrite anything.

### Redirects

`scripts/generate-redirects.mjs` emits **281 permanent redirects** covering every old
URL in both languages — each product, each blog post, the old English page paths
(`/about-us-2/`, `/our-services-2/`, `/our-team-2/`, `/career/`), the
`/product-category/…` pages, and the percent-encoded Arabic paths
(`/ar/عن-الشركة/` and friends). Old links and existing Google rankings keep working.

---

## The contact form

A static site can't send email, so delivery is handed off. The form tries three
things in order, configured in `src/config/site.ts`:

1. **`formEndpoint`** — a third-party handler (Formspree, Web3Forms, your host).
   Takes precedence when set. Receives JSON at its own URL.
2. **`netlifyForm`** — currently `'contact'`. Netlify Forms, which is what the site
   uses today. Submissions post urlencoded back to the page path.
3. **Neither** — opens the visitor's mail client with everything they typed,
   addressed to `email`. Never a dead end.

### How the Netlify path is wired

Netlify's build bot scans the **deployed HTML**, so the form carries `name`,
`data-netlify` and `data-netlify-honeypot` in the static output, plus a hidden
`form-name` input that a JS-submitted form has to send in its own payload. Break any
of those and detection silently stops — the form will appear to work and post into
nothing.

Two things live in Netlify's settings rather than in this repo:

- **Form detection must be enabled.** New Netlify sites ship with
  `processing_settings.ignore_html_forms: true`, which makes correct markup produce
  zero detected forms. It is off for this site. Detection runs at deploy time, so
  enabling it only takes effect on the **next** build.
- **The email notification** to `info@smartland.com.eg` is a site hook
  (`type: email`, `event: submission_created`), not a repo setting.

Submissions are also kept in the Netlify dashboard under **Forms**. The free tier
covers 100 per month; past that Netlify stops accepting them, so if enquiry volume
ever climbs, move to `formEndpoint` and a paid handler.

The honeypot field (`website`) is declared to Netlify as well as checked client-side,
so both spam filters agree on which field is the trap.

---

## Design notes

**The logo.** `src/assets/brand/` holds the official wordmark in dark and white. The
favicon and app icons are cropped from the mark itself (`scripts/fetch-brand-assets.mjs`)
so the tab icon is the real "M and sun", not an approximation.

**Palette.** Deep Nile-vegetation green (`--color-silt`) against pale limestone, with
chlorophyll green as the single bright accent, used sparingly.

**Type.** Archivo Variable for display (set at expanded widths), IBM Plex Sans for body,
IBM Plex Mono for analysis data — and IBM Plex Sans Arabic for everything in Arabic,
since Archivo and Plex Mono have no Arabic glyphs. All self-hosted: no Google Fonts
request, no external dependency.

**The composition meter.** The recurring mark across the site: a product's N-P-K read as
one stacked bar. The three nutrient colours (N aqua, P blue, K orange) are a validated
categorical set — they clear colourblind separation and contrast in both the light and
dark variants, checked all-pairs. Two of the light-mode steps sit under 3:1 contrast,
which is why **every segment is directly labelled**: identity never rests on colour
alone. If you change these colours, re-validate them; don't eyeball it.

The nutrient colours encode data and are never used for decoration. The brand accent is
never used for a data series.

**Motion.** Two mechanisms, kept deliberately apart:

- `.rise` — CSS-only, fires on load, for content already in view (hero, page headers).
  Needs no JavaScript, so the first screen paints animated regardless.
- `.reveal` — fires on scroll via one IntersectionObserver in the layout.

Plus count-up on the homepage figures, staggered composition bars, and hover states on
cards and navigation.

Two rules hold the whole system together:

1. **`prefers-reduced-motion` disables all of it.** Not "faster" — off. The page becomes
   static, never half-faded.
2. **Scroll-reveal styles are scoped to `.js`**, set by an inline script before first
   paint. Without JavaScript, nothing is hidden — you get the full page, unanimated.
   (Getting this wrong is how a JS hiccup turns a site blank.)

---

## Things Smart Land should action

1. **The old WordPress is compromised.** Three casino-spam posts had been injected into
   the blog — one machine-spun to dodge keyword filters ("Slots" → "Ports"). They're
   filtered out of this build, but whatever allowed it is still open until WordPress is
   taken down. Take it down or clean it — the spam damages search ranking.

2. **`wp-json` is fully public.** The entire content database can be dumped by anyone.
   Going static removes this.

3. **Contact details contradict each other.** The old site published two addresses
   (Factory No. 152 Industrial Area, and Second District) and two phone numbers, and the
   contact page's email was missing its `.eg`. Both are in `src/config/site.ts` —
   confirm which is which and delete what's wrong.

4. **Two figures need confirming.** Both are printed on the live site today, so this is
   a check, not a regression:
   - **Smartfruits declares boron at 15%**, next to calcium 14% and nitrogen 12%. Boron
     is a micronutrient; 15% alongside those macros is unusual enough to be worth
     re-reading off the label. The Arabic reads `بورون ١٥. %`, with a stray full stop
     that may mean the real figure is 1.5%.
   - **Amans' potassium source.** The Arabic reads `مصدره الجينات بوتاسيوم`; the English
     now says "potassium alginate", reading `الجينات` as `ألجينات`. Confirm that is right.

5. **JEWEL declares no percentage.** Its Arabic lists only "inert carriers and balanced
   co-formulants", so its card shows no analysis chips. Everything else in the range now
   states a figure. Send the active content and it will render like the rest.

6. **One post has no Arabic version** — "Wheat Farmers (Flood Irrigation – Sprinkler –
   Pivot)". It appears on the Arabic blog with a notice that it is shown in English.

7. **French product and article bodies are English.** See *Languages* above — the
   interface and page copy are French, the catalogue and blog text is not. It also has
   not been read by a native speaker.

8. **Pack shots have the brand backdrop baked in.** Every product photo is the product
   composited onto the logo's green-and-orange graphic, which makes 49 products look
   alike in a grid. Clean pack shots on a plain background would improve the catalogue
   more than any other single change. This is the largest remaining gap, and it needs a
   camera — nothing in the code can fix it.

9. **Test the contact form once DNS moves.** It is wired to Netlify Forms and the
   notification to `info@smartland.com.eg` is configured, but no submission has been
   sent through it yet — send one and confirm the mail arrives.
