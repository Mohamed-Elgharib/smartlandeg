import { defineWorld } from '../types';

/**
 * Nigromate — premium potassium humate in a grass-green sack.
 * The label cuts the ground open: lit grass above, crumbling black soil below.
 */
export default defineWorld({
  scheme: 'dark',
  colors: {
    bg: '#231710',
    surface: '#33231a',
    ink: '#f7f3e8',
    muted: '#cfc0ad',
    line: '#54402f',
    accent: '#86c24a',
    accentInk: '#16240a',
  },
  display: 'grotesk',
  glyph:
    '<path d="M12 1.6C17.4 1.6 20.4 5.4 20.4 9.8C20.4 14.4 17 17 13.3 17.3V22.4H10.7V17.3C7 17 3.6 14.4 3.6 9.8C3.6 5.4 6.6 1.6 12 1.6Z" fill="currentColor"/>',
  words: [
    { text: 'PREMIUM POTASSIUM HUMATE', lang: 'en' },
    { text: 'STRONGER ROOTS', lang: 'en' },
    { text: 'HEALTHIER PLANTS', lang: 'en' },
  ],
});
