import { defineWorld } from '../types';

/**
 * Cupi-ditas Citrus — the calcium formula for citrus groves, in a cream bucket.
 * The label looks into the shade of a citrus tree: dark leaves, lit fruit.
 */
export default defineWorld({
  scheme: 'dark',
  colors: {
    bg: '#0d2a1b',
    surface: '#153a27',
    ink: '#fdf8e8',
    muted: '#c2d3bd',
    line: '#2c573e',
    accent: '#f29a2e',
    accentInk: '#2b1600',
  },
  display: 'rounded',
  glyph:
    '<circle cx="12" cy="14.4" r="8.4" fill="currentColor"/><path d="M12.4 5.4C12.6 2 16 0.6 20.6 1.2C20 4.8 16.6 6.8 12.4 5.4Z" fill="currentColor"/>',
  words: [
    { text: "DOESN'T CONTAIN NITROGEN", lang: 'en' },
    { text: 'GOOD GREENS GREEN GOODS', lang: 'en' },
    { text: 'Unlock soil balance with our unique fertilizer formula', lang: 'en' },
  ],
});
