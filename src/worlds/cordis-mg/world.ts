import { defineWorld } from '../types';

/**
 * Cordis MG — a magnesium gel in a pale green tub.
 * The label is a macro photograph: one long blade, one drop. The world is that
 * scale — down among the leaves on a wet morning, waiting for the drop to fall.
 */
export default defineWorld({
  scheme: 'light',
  colors: {
    bg: '#dcebd1',
    surface: '#eef6e7',
    ink: '#173a12',
    muted: '#3f6237',
    line: '#b5d0a4',
    accent: '#357f2b',
    accentInk: '#ffffff',
  },
  display: 'grotesk',
  // the hanging drop
  glyph: '<path d="M12 1.6C15.4 6.4 19.2 10.6 19.2 15.2A7.2 7.2 0 0 1 4.8 15.2C4.8 10.6 8.6 6.4 12 1.6Z" fill="currentColor"/>',
  words: [{ text: 'GREEN LEAVES GREENER LIVES', lang: 'en' }],
});
