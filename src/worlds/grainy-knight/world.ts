import { defineWorld } from '../types';

/**
 * Grainy Knight — granular single super phosphate in a mint-and-green sack.
 * High noon in the root field: beets and potatoes shouldering out of dark soil,
 * green wheat in ranks behind, granules tumbling between the rows.
 */
export default defineWorld({
  scheme: 'dark',
  colors: {
    bg: '#0f3d3c',
    surface: '#17504c',
    ink: '#eefbf3',
    muted: '#b5ddc9',
    line: '#2d6e64',
    accent: '#5fd487',
    accentInk: '#06281e',
  },
  display: 'serif',
  glyph:
    '<path d="M12 22C8.5 17.5 8.5 10 12 2C15.5 10 15.5 17.5 12 22Z M9.6 22C4.5 20.5 1.8 16.5 1.5 9.5C6.5 11.5 9.3 15.5 9.6 22Z M14.4 22C19.5 20.5 22.2 16.5 22.5 9.5C17.5 11.5 14.7 15.5 14.4 22Z" fill="currentColor"/>',
  words: [
    { text: 'جذور أقوى', lang: 'ar' },
    { text: 'إزهار أكثر', lang: 'ar' },
    { text: 'لكل الزروع', lang: 'ar' },
  ],
});
