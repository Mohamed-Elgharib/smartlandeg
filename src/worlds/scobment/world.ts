import { defineWorld } from '../types';

/**
 * Scobment — zinc phosphite in a white flask with a near-black brown label.
 * The label's gold emblem is a cross-section: a lattice sun-flower standing on
 * the horizon, its root running down through zigzag layers of earth.
 */
export default defineWorld({
  scheme: 'dark',
  colors: {
    bg: '#1c120c',
    surface: '#2a1c13',
    ink: '#fbf1dc',
    muted: '#d3bf9f',
    line: '#4d3622',
    accent: '#dcae58',
    accentInk: '#22150b',
  },
  display: 'serif',
  glyph:
    '<circle cx="12" cy="7" r="5.6" fill="currentColor"/><path d="M10.9 12H13.1V22.5H10.9Z" fill="currentColor"/><path d="M2 15.4L5.2 13L8.4 15.4V18L5.2 15.6L2 18ZM15.6 15.4L18.8 13L22 15.4V18L18.8 15.6L15.6 18ZM2 20.4L5.2 18L8.4 20.4V23L5.2 20.6L2 23ZM15.6 20.4L18.8 18L22 20.4V23L18.8 20.6L15.6 23Z" fill="currentColor"/>',
  words: [
    { text: 'ROOT EMPOWERMENT FORMULA', lang: 'en' },
    { text: 'ROOT FORCE', lang: 'en' },
    { text: 'ZINC PHOSPHITE', lang: 'en' },
  ],
});
