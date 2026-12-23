import { defineWorld } from '../types';

/**
 * Portam 10-50-10+S — the Portam field at a misty morning.
 * Phosphorus for flowering: white blossom on the vines, egrets on the bank, mist rolling through the rows.
 */
export default defineWorld({
  scheme: 'light',
  colors: {
    bg: '#e3efe9',
    surface: '#f5faf5',
    ink: '#1d3b35',
    muted: '#48655d',
    line: '#bdd3c8',
    accent: '#2f7d5b',
    accentInk: '#ffffff',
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
