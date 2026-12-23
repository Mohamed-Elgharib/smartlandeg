import { defineWorld } from '../types';

/**
 * Cupi-ditas — a calcium and boron powder for salty soil, in a cream paper sack.
 * The label is a paper garden: flat green tulip-sprouts climbing out of a dark hedge.
 */
export default defineWorld({
  scheme: 'light',
  colors: {
    bg: '#ecebdd',
    surface: '#f7f6ec',
    ink: '#06351f',
    muted: '#3f5f4b',
    line: '#cdd3bb',
    accent: '#006839',
    accentInk: '#f7f6ec',
  },
  display: 'rounded',
  glyph:
    '<circle cx="12" cy="3.6" r="2.6" fill="currentColor"/><path d="M4 7C8 7 11.2 9 12 13C12.8 9 16 7 20 7V14.5C20 19.5 16.5 22.5 12 22.5C7.5 22.5 4 19.5 4 14.5Z" fill="currentColor"/>',
  words: [
    { text: 'Soil savior, root reviver.', lang: 'en' },
    { text: 'GOOD GREENS, GREEN GOODS', lang: 'en' },
    { text: 'Unlock soil balance with our unique fertilizer formula', lang: 'en' },
  ],
});
