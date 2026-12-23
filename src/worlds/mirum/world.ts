import { defineWorld } from '../types';

/**
 * Mirum — suspended concentrated calcium in a white bucket.
 * The label is an apple orchard at noon: a deep green band sagging over blue sky,
 * hard red apples on the branch, and small white diamonds around the words.
 */
export default defineWorld({
  scheme: 'light',
  colors: {
    bg: '#e6eff9',
    surface: '#f8fbff',
    ink: '#12301a',
    muted: '#3f5c49',
    line: '#c1d5ea',
    accent: '#c21f2c',
    accentInk: '#ffffff',
  },
  display: 'grotesk',
  glyph:
    '<path d="M12 7.6C13.8 5.8 18 5.6 19.9 8.4C22 11.8 20 18 16.8 20.7C15 22.2 13.4 21.5 12 21C10.6 21.5 9 22.2 7.2 20.7C4 18 2 11.8 4.1 8.4C6 5.6 10.2 5.8 12 7.6Z" fill="currentColor"/><path d="M12.2 5.8C12 3 14 1.2 17.2 1.2C17.2 4.2 15.2 6 12.2 5.8Z" fill="currentColor"/>',
  words: [
    { text: 'FOR ULTIMATE HARDNESS', lang: 'en' },
    { text: 'SUSPENDED CONCENTRATED CALCIUM', lang: 'en' },
    { text: 'PROVIDES THE PLANTS WITH CALCIUM', lang: 'en' },
  ],
});
