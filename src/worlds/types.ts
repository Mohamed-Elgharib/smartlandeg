/**
 * A product's world: the palette, type and label words that turn its page into
 * a place of its own. The drawn scenes live beside this file as `Hero.astro`
 * and `Motif.astro`; see README.md in this folder for the full contract.
 */

/** The three display faces a world may speak in. All self-hosted. */
export type WorldDisplay =
  /** Baloo 2 — soft and rounded; the default cartoon voice. */
  | 'rounded'
  /** Fraunces — a warm, slightly wonky serif for heritage and harvest labels. */
  | 'serif'
  /** Archivo — the site's own grotesk, for technical or bold labels. */
  | 'grotesk';

export interface WorldColors {
  /** Page background — the sky, soil or paper the whole page sits in. */
  bg: string;
  /** Panels and tiles resting on the background. */
  surface: string;
  /** Body text. Must reach 4.5:1 on both `bg` and `surface`. */
  ink: string;
  /** Secondary text. Must reach 4.5:1 on both `bg` and `surface`. */
  muted: string;
  /** Hairlines and tile borders. */
  line: string;
  /** The label's loudest colour: buttons, bullets, highlights. */
  accent: string;
  /** Text on top of `accent`. Must reach 4.5:1 on it. */
  accentInk: string;
}

/** A phrase printed on the pack, quoted as printed — never paraphrased or invented. */
export interface LabelWord {
  text: string;
  /** Language the phrase is printed in, so screen readers pronounce it right. */
  lang: 'en' | 'ar' | 'fr';
}

export interface World {
  /** Whether `bg` is dark or light; picks the logo and the header treatment. */
  scheme: 'dark' | 'light';
  colors: WorldColors;
  display: WorldDisplay;
  /**
   * The label's small emblem as SVG markup for a 24×24 viewBox, drawn with
   * `fill="currentColor"` (no fixed colours). Used for bullets and badges.
   */
  glyph: string;
  /** Up to three phrases printed on the label. Omit when it carries none. */
  words?: LabelWord[];
}

export function defineWorld(world: World): World {
  return world;
}
