# Worlds

Every product page is a place of its own, and the place is the whole page: the
hero scene fills the window behind everything and stays there, the product stands
in it, and the page template (`src/pages/[...locale]/products/[slug].astro`) is
only the furniture that passes over it — a pinned info panel on one side, a column
of cards on the other, the product in the open strip between them. What makes a
page *that product's* page lives here, in one folder per product slug:

```
src/worlds/<slug>/
  world.ts      palette, display face, glyph, the words printed on the label
  Hero.astro    the scene the product stands in
  Motif.astro   the label's own artwork, redrawn large
```

`aeris-super/` is the reference world. Read its three files before drawing another.

A product with no folder falls back to the house world (Smart Land's valley green,
no drawn scenes), so a new product never breaks the build.

---

## The hand

All worlds are drawn in one hand — the flat, friendly cartoon of the Aeris Super
label — so the catalogue reads as one family even though no two pages look alike.

- **Flat shapes, no outlines.** Form comes from silhouette and from two or three
  tonal steps of one colour laid side by side (a light hill, a mid hill, a dark
  bush), never from strokes around things or realistic shading.
- **Soft geometry.** Leaves are pointed ovals. Clouds are rows of overlapping
  circles. Hills are long slow curves. Bushes are flat-bottomed blobs. Fruit is a
  circle with a highlight blob and a leaf. Nothing has a sharp corner unless the
  label's own design is angular.
- **Gradients only as air.** One soft wash for a sky or a glow is fine. Objects are
  flat fills.
- **A small palette lifted from the label**: four to six hues plus white. Sample
  them from the pack shot; do not reach for colours the label does not have.
- **Depth by layers**: far (sky, glow) → middle (the emblem or subject) → near
  (ground, foliage). The product stands on the near layer.
- **Redraw, don't trace.** If the label carries a photograph (mangoes, a field at
  sunrise, strawberries), draw its *subject* in this hand. If it carries an
  illustration or an emblem, redraw that. If it is ornamental (the gold deco
  linework on Salutem and Scobment), build a place out of the ornament.
- **No lettering, no logos, no faces** unless the label itself has a character.
  Words are set by the page, not drawn.

Each world must be a different place: different subject, time of day, weather,
composition and motion from its siblings. Aeris Super is the reference for the
*hand*, not a composition to repeat — halos + leaf crown + cloud band + hills is
taken.

---

## `world.ts`

```ts
import { defineWorld } from '../types';

export default defineWorld({
  scheme: 'dark',                    // is `bg` dark or light? picks the header logo
  colors: {
    bg: '#12397a',                   // the page: the sky, soil or paper it all sits in
    surface: '#1a4890',              // panels and tiles on top of bg
    ink: '#f4f9ff',                  // body text
    muted: '#c0d6f3',                // secondary text
    line: '#2e5fa9',                 // hairlines
    accent: '#8fd14f',               // the label's loudest colour: buttons, bullets
    accentInk: '#0b2a10',            // text on accent
  },
  display: 'rounded',                // 'rounded' | 'serif' | 'grotesk'
  glyph: '<path d="…" fill="currentColor"/>',
  words: [{ text: 'Fungal protection, garden perfection', lang: 'en' }],
});
```

- **colors** come from the label. `world-check` enforces contrast: `ink` and `muted`
  at 4.5:1 on both `bg` and `surface`, `accentInk` at 4.5:1 on `accent`, `accent` at
  3:1 on `surface`. `bg` and `surface` should be close neighbours (surface a step
  lighter on a dark world, a step off-white on a light one). Light worlds are
  welcome — a kraft-paper or cream label should be a light page.
- **display** — `rounded` (Baloo 2, the default cartoon voice), `serif` (Fraunces,
  for heritage, harvest and deco labels), `grotesk` (Archivo, for technical or
  heavy-set labels). Match the label's own lettering.
- **glyph** — the label's small emblem (a leaf, a drop, a sun, a grape) as SVG
  markup for a `24 × 24` viewBox, drawn only with `currentColor`. It becomes the
  badge, the bullets and the chips, so it must read at 18 px: one bold shape.
- **words** — up to three phrases *printed on the pack*, quoted exactly, each with
  the language it is printed in. This is a quotation, not copywriting: if you cannot
  read a phrase with certainty, leave it out; if the label carries none, omit the
  field. Never write a claim the label does not make. Skip the product name, pack
  size, "shake before use" and analysis figures — the page already shows those.

---

## Scenes

Both scenes are **one static `<svg>`** followed by **one `<style is:inline>`**. No
frontmatter logic, no `{expressions}` inside the SVG, no child components — the
checker and the preview tool read the file as plain markup.

```astro
---
/** <Product> — hero. One line on what the place is. */
---

<svg class="w-<slug>-hero" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
  …
</svg>

<style is:inline>
  .w-<slug>-hero … { … }
</style>
```

|            | `Hero.astro`                     | `Motif.astro`                    |
|------------|----------------------------------|----------------------------------|
| root class | `w-<slug>-hero`                  | `w-<slug>-motif`                 |
| viewBox    | `0 0 1600 1000`                  | `0 0 1600 900`                   |
| fit        | `xMidYMax slice`                 | `xMidYMid slice`                 |
| ids        | start with `hero-`               | start with `motif-`              |
| desktop    | the whole viewBox, as the page   | the whole viewBox, in a card     |
| phone      | about `x 570–1030`, full height  | only `x 200–1400` is visible     |

### Hero — the world the page is

On a product page the hero is not a picture in a frame: it covers the window,
fixed, for the whole length of the page, and the product stands on its ground.
A wide screen shows the whole viewBox, with the info panel over roughly the
left quarter and, once the page scrolls, cards over the right quarter; the
middle is always open. A phone held upright shows only the middle of the
drawing at full height (about `x 570–1030`), so the sky straight above the
product and the ground under it have to carry the place there. (A home-page
flagship card still shows the same scene in a frame.) Compose around the
product:

- A cut-out bottle or pouch covers roughly `x 610–990, y 275–935`. Buckets are
  wider (about `x 455–1145`). Every product has a cut-out today
  (`src/assets/products-cut/`); if one is ever missing, the page pins the original
  shot up as a white sticker card instead, covering about `x 365–1235, y 300–895`.
  The preview shows whichever it is in place.
- Put **ground under its feet**: the product's base sits at `y ≈ 935`, so the near
  layer should cross the centre somewhere around `y 880–940`.
- The centre is hidden, so the interest belongs **around** the product: the sky
  above `y 270`, the flanks, the ground. A big emblem directly behind the product is
  good when it is larger than the product and shows around it (Aeris's leaf crown).
- On a phone only the middle half of the width is visible and the product fills
  most of it — make sure the top band and the ground still tell the story there.

### Motif — the label's artwork, given room

No product in front. Centre the emblem or subject within `x 400–1200`; this is where
the label's illustration gets to be the whole picture. The page prints the label
`words` beneath it.

### Rules the checker enforces

- Exactly one `<svg>` with the class, viewBox, fit and `aria-hidden="true"` above.
- Literal colours only inside the SVG — no `var(--…)` (the preview cannot resolve
  them, and a scene's colours are its own anyway).
- No `<text>`, `<image>`, `<script>`, `<foreignObject>`, external URLs, or `<style>`
  inside the SVG.
- `<style is:inline>` (a bundled style would ship on all 147 product pages).
- Every selector starts with `.w-<slug>`; every `@keyframes` is named `w-<slug>-…`
  or is one of the shared ones below.
- Each scene file under 40 kB — it is inlined into the page.

---

## Motion

Each world moves in its own way, and the motion should come from the product:
liquids drip, ripple and bubble; powders and granules sift and settle; a sunrise
label turns its rays; a root stimulant grows roots; fruit sways on the branch.
Aim for one slow ambient movement, one or two small lively ones, and — in the
motif — an entrance that plays as the tile scrolls into view.

- **CSS only**, in the scene's own `<style is:inline>`.
- **The resting pose is the whole picture.** With no CSS at all, the SVG must be the
  complete drawing: that is what the preview renders and what a visitor who prefers
  reduced motion gets. Entrances therefore animate *from* a hidden state with
  `animation-fill-mode: backwards` — never rest at `opacity: 0`, never rely on
  `forwards`.
- Animate `transform` and `opacity` (and `stroke-dashoffset` to draw a line). Put the
  animation on an element that has **no `transform` attribute** — position with an
  outer `<g transform="…">`, animate the inner element — and give animated elements
  `transform-box: fill-box; transform-origin: center` (or whatever pivot suits: a
  leaf pivots at its stem).
- Stagger with a custom property: `style="--i:3"` on the element, then
  `animation-delay: calc(var(--i) * -0.4s)`.
- Slow and calm: ambient loops of 5–90 s, nothing that flashes or strobes, no more
  than about 40 animated elements per scene.

The page gives every scene three things (the hero gets all three, the motif the
first two):

| | |
|---|---|
| `.is-live` | on the tile while it is on screen. The scene's animations are paused whenever it is not, so an entrance plays when the tile scrolls in. Endless loops also hold still while the page is actually scrolling, and pick up where they left off |
| `--p` | `0 → 1` as the tile travels up through the viewport — use for parallax: `transform: translateY(calc(var(--p, 0.5) * 40px - 20px))` |
| `--mx`, `--my` | `-1 → 1`, the pointer over the hero — `translate(calc(var(--mx, 0) * -12px), 0)` |

Always give the fallback (`var(--p, 0.5)`, `var(--mx, 0)`).

**`--p`, `--mx` and `--my` do not inherit.** The page finds the rules in your
`<style>` that use them and sets the value on exactly the elements those rules
select — so use them in a rule that selects the element that moves (a layer group:
`.w-<slug>-far`), never on a child expecting it to arrive from above, and only as a
plain number inside `calc()`. This is for speed: an inherited value would make the
browser re-style every shape in the drawing on every frame of a scroll (about 16 ms
for one scene, measured). Move a handful of layer groups, not dozens of shapes.

**The page also moves the whole scene.** As a tile travels up the viewport its `<svg>`
slides a few percent behind the frame and is drawn about 12% larger than the frame
(7% in a flagship card, where the product stands on the scene's ground), so a scene
needs nothing of its own to feel deep — but keep anything that must not be cropped
at least 6% in from every edge. Do not put a `transform` on the root `<svg>` yourself:
the page owns it.

**A product page's hero is moved as one layer** (`src/scripts/stage.ts`): the view
closes in on the product by a few percent from the top of the page to its foot, the
scene leans a little away from the pointer and the product the other way, and the
product tips against a fast scroll. There, `--p` stays at `0.5` and `--mx`/`--my` at
`0` — the drawing is the size of the window, and repainting it for every frame of a
scroll would cost more than it shows. Its own loops run as in any scene.

Shared keyframes any world may use (defined in `src/styles/world.css`):
`w-turn` (full rotation), `w-sway` (±3°), `w-drift` (translateX by `--drift`),
`w-float` (translateY by `--float`), `w-twinkle` (opacity), `w-pulse` (scale by
`--pulse`), `w-bob`.

---

## Families

Several products share a label design (the eight Portam blends; fine and grainy
Cleopatra; the Cordis line). Siblings should be recognisably related and still be
different places — another hour, season or weather; another part of the same
landscape; another movement.

A family may share one drawing: put the scene in `src/worlds/_<family>/Hero.astro`
(root class `w-<family>-hero`, selectors `.w-<family>…`), and make each product's
file a thin wrapper that picks a variant:

```astro
---
import Scene from '../_portam/Hero.astro';
---

<div class="w-portam--dusk" style="display:contents"><Scene /></div>
```

A shared scene is the one place colours may be custom properties: the variant class
re-points a palette (`--pt-sky0`, …) and shows or hides its own props. The static
preview cannot resolve those, so it draws every variant in the base palette — check
family variants in the browser (`npm run dev`), not in `.world-previews/`.

The shared scene's stylesheet then restyles per variant —
`.w-portam--dusk .w-portam-sky { fill: #2b2350; }`,
`.w-portam--dusk .w-portam-stars { display: inline; }` — CSS `fill` and `display`
override the SVG's own attributes. Every sibling still has its own `world.ts`.
The preview renders the base variant; to look at another, temporarily make it the
base.

---

## Page worlds

The site's own pages are worlds too — home, the catalogue, research, services,
about, field notes, careers, contact, the 404. Each lives in a folder named
`page-<key>` beside the product worlds and obeys everything above (the hand,
`world.ts`, the scene rules, motion), with these differences:

```
src/worlds/page-<key>/
  world.ts      palette, display face, glyph (no `words` — nothing is printed on a page)
  Hero.astro    the place this page happens in      class w-page-<key>-hero
  Motif.astro   a second, closer view of it         class w-page-<key>-motif
  <Name>.astro  optional extra scenes (PascalCase)  class w-page-<key>-<name>, ids <name>-…
```

- **The subject is the page, not a label.** Draw what the page is about — the labs
  for Research, the people in the field for Services — in the same flat cartoon hand.
  The palette is the world's own choice, but it should feel like Smart Land: valley
  greens, the logo's orange sun, Nile blue, soil and wheat tones are the home keys.
  No two page worlds share a palette, a time of day or a composition.
- **Nothing stands in front of the hero.** There is no product covering the centre,
  so the hero is a complete picture with its subject *in* the centre. The title is
  set in a tile beside the scene (below `1024px`: above it), never on top of it, so
  leave no blank area "for text". The frame it is shown in runs from `4:5` (phone,
  showing `x 400–1200`) through about `6:5` (a 1440px desktop, showing
  `x 200–1400`) to `16:10` (tablet, the whole viewBox) — so keep everything that
  matters inside `x 400–1200` and let the rest be landscape.
- **Extra scenes** choose their own `viewBox` (starting `0 0`) and
  `preserveAspectRatio`, and follow every other rule. Import them straight into the
  page: `import Lab from '~/worlds/page-research/Lab.astro'`. Keep each scene under
  40 kB and a page under about five scenes.
- Scenes never carry words, numbers, logos or people's faces. Figures may appear as
  simple faceless cartoon people (a circle head, a flat body) where the page is
  about people.

### Building the page

The page file is furniture made of the same rounded tiles as a product page. The
shared pieces (`src/styles/world.css`, loaded on every page):

| piece | what it is |
| ----- | ---------- |
| `<Base world={world} …>` | sets the `--w-*` tokens, themes the header, browser chrome and footer |
| `.world` > `.wpage` | page padding, then a column of rows |
| `.wrow` | a row: 12 columns from `1024px`, one column below. Children take `lg:col-span-N` |
| `<PageMast world title eyebrow lede back tag>` | the masthead — title tile + hero scene. Default slot: buttons. `slot="hero"`: overlay |
| `.tile` + `.tile__pad` | a rounded surface tile and its padding. Variants: `tile--paper` (white, for dense reading), `tile--deep` (the dark pole), `tile--cta` (accent) |
| `.tile.tile--scene[data-scene]` > `.scene` > `<Scene />` | a tile that is a drawn scene; give it an aspect ratio or a height. Add `data-pointer` for `--mx/--my` |
| `<CtaTile world title lede>` | the closing ask; slot: buttons (`btn btn-solid`, `btn btn-outline`) |
| `.w-display`, `.tile__title`, `.w-eyebrow`, `.w-lede`, `.w-muted`, `.w-figure`, `.w-link` | type that follows the world |
| `.w-card`, `.w-mark`, `.badge`, `.w-chip`, `.rows`, `.features` | inset card, glyph mark, list furniture |
| `.rise` (`style="--i:n"`), `.reveal` (`data-delay`) | entrance on load / on scroll |

```astro
---
import Base from '~/layouts/Base.astro';
import PageMast from '~/components/PageMast.astro';
import CtaTile from '~/components/CtaTile.astro';
import { getPageWorld } from '~/worlds';
const world = getPageWorld('research');
const { Motif } = world;
---
<Base locale={locale} title={c.title} description={c.lede} world={world}>
  <div class="world">
    <div class="wpage">
      <PageMast world={world} eyebrow={c.eyebrow} title={c.title} lede={c.lede} />
      <div class="wrow">
        <section class="tile reveal lg:col-span-7"><div class="tile__pad">…</div></section>
        <div class="tile tile--scene reveal lg:col-span-5" data-scene>
          <div class="scene">{Motif && <Motif />}</div>
        </div>
      </div>
      <CtaTile world={world} title={c.closerHeading}>…</CtaTile>
    </div>
  </div>
</Base>
```

Rules for the page file:

- Colour comes from the tokens only (`var(--w-ink)`, `--w-muted`, `--w-surface`,
  `--w-line`, `--w-accent`, `--w-accent-ink`, `--w-bg`, `--w-deep`), never from the
  old `--color-*` palette or a literal hex — except inside `tile--paper`, which is
  always light and uses `--color-ink*`.
- Every string comes from the existing copy (`getCopy(locale)`, `t()`); all three
  locales must render, and the layout must mirror correctly in Arabic (logical
  properties: `ms-`/`me-`/`ps-`/`pe-`/`start`/`end`, never left/right).
- Page-specific CSS goes in a `<style>` block in the page file, with class names
  prefixed by the page key (`.research-…`).
- Works from 360px wide up, with no horizontal scroll, and with reduced motion.

## Tools

```bash
node scripts/world-zoom.mjs <slug>          # enlarge the pack shot to read the label
node scripts/world-preview.mjs <slug>       # render both scenes → .world-previews/
node scripts/world-check.mjs <slug> …       # the contract, including contrast
node scripts/cutout-products.mjs            # regenerate cut-outs after adding a pack shot
node scripts/cutout-check.mjs <slug>        # a JPEG shot's outline over the photo, and its cut-out
```

`world-preview` writes `<slug>-hero.png` and `<slug>-motif.png`: the desktop frame on
the left, the phone crop on the right, the product standing where the page puts it.
Look at them. An SVG that reads well as code is often wrong as a picture — shapes
off-canvas, a subject hidden behind the pack, a ground line floating above the
product's feet.
