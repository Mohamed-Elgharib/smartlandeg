import { defineWorld } from '../types';

/**
 * Jewel — a concentrated growth regulator in a small vial.
 * The label is silver, set in wide heavy capitals, with a cut gem whose crown is
 * leaf green and whose point is brown soil, and an eight-pointed orange star.
 * The one angular world: everything here is faceted, nothing is round.
 */
export default defineWorld({
  scheme: 'light',
  colors: {
    bg: '#e3e6e0',
    surface: '#f2f4ef',
    ink: '#12301c',
    muted: '#4d5a4c',
    line: '#c3cabf',
    accent: '#2c7a2a',
    accentInk: '#ffffff',
  },
  display: 'grotesk',
  glyph:
    '<path d="M12 1.5L22.5 7.5 18.5 11.2 12 5ZM12 1.5L1.5 7.5 5.5 11.2 12 5ZM12 6.6L17.5 12 12 17.2 6.5 12ZM1.6 9.6L5.4 13 11.2 18.6V22.5H6ZM22.4 9.6L18.6 13 12.8 18.6V22.5H18Z" fill="currentColor"/>',
  words: [{ text: 'Natural Plant Growth Enhancer', lang: 'en' }],
});
