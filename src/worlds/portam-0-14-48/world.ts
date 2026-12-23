import { defineWorld } from '../types';

/**
 * Portam 0-14-48 — the Portam field at sunset.
 * Potassium for fruit fill: a pale sun sinking behind bars of red cloud, dark bunches in the rows.
 */
export default defineWorld({
  scheme: 'dark',
  colors: {
    bg: '#4d1a18',
    surface: '#602421',
    ink: '#fff1e2',
    muted: '#f0c9b2',
    line: '#83392f',
    accent: '#ffa733',
    accentInk: '#331000',
  },
  display: 'serif',
  glyph:
    '<path d="M11.2 14.6C4.9 14.8 1.7 11 1.6 5.4C7.4 5.3 11 8.7 11.2 14.6ZM12.6 14.6C11.9 7.7 15.6 2.7 22.4 2.3C22.8 9.2 19.3 14.3 12.6 14.6Z" fill="currentColor"/><path d="M4 22A8.2 5.6 0 0 1 20 22Z" fill="currentColor"/>',
  words: [
    { text: 'HELPING YOU MAKE THE MOST OF EVERY SUNRISE', lang: 'en' },
    { text: 'Water soluble', lang: 'en' },
    { text: 'PREMIUM QUALITY', lang: 'en' },
  ],
});
