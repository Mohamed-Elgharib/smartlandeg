import { defineWorld } from '../types';

/**
 * Portam 20-20-20 — the Portam field at full bright day.
 * Balanced feed, noon light: label-blue sky, the whole orange sun, a tractor out working.
 */
export default defineWorld({
  scheme: 'dark',
  colors: {
    bg: '#005a94',
    surface: '#0a6aa8',
    ink: '#f3faff',
    muted: '#d6edfa',
    line: '#2c86bf',
    accent: '#ffb52e',
    accentInk: '#2e1a00',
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
