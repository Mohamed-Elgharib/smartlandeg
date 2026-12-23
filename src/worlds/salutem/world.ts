import { defineWorld } from '../types';

/**
 * Salutem — potassium phosphite in a white flask with a near-black green label.
 * The label is gold deco ornament: a lotus with three orbiting orbs inside a ring,
 * quarter-fans in the corners. Here the ornament is a temple garden at night.
 */
export default defineWorld({
  scheme: 'dark',
  colors: {
    bg: '#081c14',
    surface: '#0f2a1f',
    ink: '#f7f0dc',
    muted: '#c9c4a6',
    line: '#2b4a39',
    accent: '#d4b56c',
    accentInk: '#0a1f16',
  },
  display: 'serif',
  glyph:
    '<path d="M12 21C5.5 19.5 2.5 13.5 2.5 5.5C6.4 6.4 8.6 8.6 9.6 11.4C9.7 8.6 10.6 6.8 12 5C13.4 6.8 14.3 8.6 14.4 11.4C15.4 8.6 17.6 6.4 21.5 5.5C21.5 13.5 18.5 19.5 12 21Z" fill="currentColor"/><circle cx="12" cy="2.6" r="1.7" fill="currentColor"/>',
  words: [
    { text: 'ETERNAL IMMUNITY FORMULA', lang: 'en' },
    { text: 'HIGH ABSORPTION', lang: 'en' },
    { text: 'POTASSIUM PHOSPHITE', lang: 'en' },
  ],
});
