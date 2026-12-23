import { defineWorld } from '../types';

/**
 * Duritium — calcium and boron, "guarding your growth".
 * A mint label set in a bookish serif, with a mandala of half-light, half-dark
 * leaves around a golden drop. The world is a formal garden laid out from them.
 */
export default defineWorld({
  scheme: 'light',
  colors: {
    bg: '#d5ebcb',
    surface: '#e8f5e1',
    ink: '#053824',
    muted: '#2f5d45',
    line: '#a9d0a2',
    accent: '#0b6b3f',
    accentInk: '#f1faec',
  },
  display: 'serif',
  glyph:
    '<path d="M12 1.5C6 7 5.6 15 11.2 20.6V23h1.6V20.6C18.4 15 18 7 12 1.5ZM12.8 6.2C15.6 10 15.4 14.6 12.8 18Z" fill="currentColor" fill-rule="evenodd"/>',
  words: [
    { text: 'GUARDING YOUR GROWTH.', lang: 'en' },
    { text: 'Convient à tous les arbres et cultures', lang: 'fr' },
    { text: 'يصلح لجميع الأشجار والمحاصيل', lang: 'ar' },
  ],
});
