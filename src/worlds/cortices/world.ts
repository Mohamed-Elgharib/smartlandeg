import { defineWorld } from '../types';

/**
 * Cortices — the colouring fertilizer, in crimson and white.
 * An apple orchard on a crimson evening under the label's banded C. The motion
 * is the product's job: green apples turning red.
 */
export default defineWorld({
  scheme: 'dark',
  colors: {
    bg: '#560a1a',
    surface: '#6d1325',
    ink: '#fff5f3',
    muted: '#f0c4c4',
    line: '#8f2f40',
    accent: '#b5d445',
    accentInk: '#2b0a08',
  },
  display: 'grotesk',
  // an apple
  glyph:
    '<path d="M12 7.3C14.3 5.3 20.6 5.5 20.6 12.2C20.6 17.6 17 22 14.2 21.6C12.8 21.4 11.2 21.4 9.8 21.6C7 22 3.4 17.6 3.4 12.2C3.4 5.5 9.7 5.3 12 7.3Z" fill="currentColor"/><path d="M12.3 6C12 3.3 14 1.3 17.2 1.4C17.2 4.2 15.2 6 12.3 6Z" fill="currentColor"/>',
  words: [
    { text: 'Five times faster absorption than any other potassium source', lang: 'en' },
    { text: 'COLOURING FERTILIZER', lang: 'en' },
  ],
});
