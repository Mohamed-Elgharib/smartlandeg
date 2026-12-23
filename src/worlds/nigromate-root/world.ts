import { defineWorld } from '../types';

/**
 * Nigromate Root — phosphorus and amino acids for rooting.
 * The label is sage green with rounded ivory cards, and one dark window where a
 * seedling hangs with its seed split and its root showing.
 */
export default defineWorld({
  scheme: 'light',
  colors: {
    bg: '#d3e0cb',
    surface: '#eeeee7',
    ink: '#232d24',
    muted: '#465540',
    line: '#b1c5a6',
    accent: '#3f6142',
    accentInk: '#f7f7f1',
  },
  display: 'serif',
  glyph:
    '<path d="M12 9.500C8.200 9.800 5.200 7.300 4.600 2.600C8.800 2.600 11.600 5.200 12 9.500ZM12 9.500C12.400 5.200 15.200 2.600 19.400 2.600C18.800 7.300 15.800 9.800 12 9.500Z" fill="currentColor"/><path d="M12 8V22M12 13C9 14 7.500 16 7.200 19.500M12 13C15 14 16.500 16 16.800 19.500" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"/>',
  words: [{ text: 'RICH IN AMINO ACIDS', lang: 'en' }],
});
