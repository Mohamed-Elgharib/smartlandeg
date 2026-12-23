import { defineWorld } from '../types';

/**
 * Mirabelli 12-12-44 — a high-potassium suspension in a crimson-lidded tub.
 * The plum bough from the label, heavy with fruit, over a pool of thick crimson
 * liquid that takes each drip in slow rings.
 */
export default defineWorld({
  scheme: 'light',
  colors: {
    bg: '#fbe6e6',
    surface: '#fff6f5',
    ink: '#3a1711',
    muted: '#7a4640',
    line: '#f0c2c4',
    accent: '#b23a50',
    accentInk: '#ffffff',
  },
  display: 'grotesk',
  glyph:
    '<path d="M12 22C8.5 17.5 8.5 10 12 2C15.5 10 15.5 17.5 12 22Z M9.6 22C4.5 20.5 1.8 16.5 1.5 9.5C6.5 11.5 9.3 15.5 9.6 22Z M14.4 22C19.5 20.5 22.2 16.5 22.5 9.5C17.5 11.5 14.7 15.5 14.4 22Z" fill="currentColor"/>',
  words: [
    { text: 'SUSPENDED CONCENTRATED FERTILIZER', lang: 'en' },
  ],
});
