import { defineWorld } from '../types';

/**
 * Grainy Cleopatra — granular super phosphate in an indigo-and-blue sack.
 * The same valley after dark: a crescent moon on the Nile, feluccas crossing,
 * cotton glowing white on the bank and granules skipping over the soil.
 */
export default defineWorld({
  scheme: 'dark',
  colors: {
    bg: '#1b1a5e',
    surface: '#262579',
    ink: '#f3f4ff',
    muted: '#c3c6f2',
    line: '#403fa0',
    accent: '#5ccb52',
    accentInk: '#0a2a0c',
  },
  display: 'rounded',
  glyph:
    '<circle cx="12" cy="6.2" r="4.6" fill="currentColor"/><circle cx="6.6" cy="10.6" r="4.6" fill="currentColor"/><circle cx="17.4" cy="10.6" r="4.6" fill="currentColor"/><circle cx="12" cy="12" r="4.6" fill="currentColor"/><path d="M12 23C7.5 23 4.2 20.5 3.4 16.2C7 16.2 10 17.4 12 19.6C14 17.4 17 16.2 20.6 16.2C19.8 20.5 16.5 23 12 23Z" fill="currentColor"/>',
  words: [
    { text: 'جذور أقوى', lang: 'ar' },
    { text: 'انتاج أكبر', lang: 'ar' },
    { text: 'إزهار أكثر', lang: 'ar' },
  ],
});
