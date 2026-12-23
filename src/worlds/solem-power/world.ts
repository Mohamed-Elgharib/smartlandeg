import { defineWorld } from '../types';

/**
 * Solem Power — a soil-salinity treatment in a white, green-ruled label.
 * Noon in the lettuce field: white sky, green heads, brown soil, salt on its way out.
 */
export default defineWorld({
  scheme: 'light',
  colors: {
    bg: '#eef7ee',
    surface: '#ffffff',
    ink: '#14251a',
    muted: '#466152',
    line: '#bfdcc5',
    accent: '#0b7f33',
    accentInk: '#ffffff',
  },
  display: 'grotesk',
  glyph:
    '<path d="M12 2A10 10 0 0 1 22 12A10 10 0 0 1 12 2ZM22 12A10 10 0 0 1 12 22A10 10 0 0 1 22 12ZM12 22A10 10 0 0 1 2 12A10 10 0 0 1 12 22ZM2 12A10 10 0 0 1 12 2A10 10 0 0 1 2 12Z" fill="currentColor"/>',
  words: [{ text: 'SOIL SALINITY TREATMENT', lang: 'en' }],
});
