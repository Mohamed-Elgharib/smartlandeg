import { defineWorld } from '../types';

/**
 * Doré — premium potassium fulvate in a cream and gold sack.
 * The label is an engraving: a half sun, ruled rays, and wheat standing in ruled fields.
 */
export default defineWorld({
  scheme: 'light',
  colors: {
    bg: '#f1ede0',
    surface: '#fbf8ef',
    ink: '#3a2a0a',
    muted: '#6b5626',
    line: '#dccfa8',
    accent: '#8a6620',
    accentInk: '#fffaf0',
  },
  display: 'serif',
  glyph:
    '<path d="M4.5 18A7.5 7.5 0 0 1 19.5 18Z" fill="currentColor"/><path d="M12 7.6V2.6M5.2 10.4L2 6.8M18.8 10.4L22 6.8M1.6 21.4H22.4" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" fill="none"/>',
  words: [
    { text: 'PREMIUM POTASSIUM FULVATE', lang: 'en' },
    { text: 'GOLDEN HARVEST', lang: 'en' },
  ],
});
