import { defineWorld } from '../types';

/**
 * Careers — "come and grow here".
 * A glasshouse nursery on a fresh morning: mint air through clean panes, trays
 * of seedlings at every stage, terracotta and coral for warmth.
 */
export default defineWorld({
  scheme: 'light',
  colors: {
    bg: '#d6efdc',
    surface: '#eef9ee',
    ink: '#123a2b',
    muted: '#3c6150',
    line: '#b9dec4',
    accent: '#e9583c',
    accentInk: '#2c0903',
  },
  display: 'rounded',
  glyph:
    '<path d="M10.8 21v-7.2C5.6 14.2 2.2 11 2 5.2c5.2-.3 8.7 2.1 9.8 6.3C12.7 6.3 16.2 3 22 2.8c.2 6.3-3.3 10.3-8.8 10.7V21a1.2 1.2 0 0 1-2.4 0Z" fill="currentColor"/>',
});
