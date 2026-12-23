import { defineWorld } from '../types';

/**
 * Services — the team out in the field with its customers.
 * Bright noon on a farm at the edge of the desert: clear sky, sun-orange
 * machinery, water in the air.
 */
export default defineWorld({
  scheme: 'light',
  colors: {
    bg: '#b5e0f7',
    surface: '#f0f9fe',
    ink: '#0d2f4a',
    muted: '#31566f',
    line: '#c9e5f4',
    accent: '#e36c09',
    accentInk: '#1f0e02',
  },
  display: 'rounded',
  // A sprinkler head throwing water both ways.
  glyph:
    '<path d="M12 21.5V10.5M12 10.5C11.6 3.6 4.6 3.2 3.4 10M12 10.5C12.4 3.6 19.4 3.2 20.6 10M7.5 21.5H16.5" fill="none" stroke="currentColor" stroke-width="2.7" stroke-linecap="round"/><circle cx="4" cy="15.4" r="1.7" fill="currentColor"/><circle cx="20" cy="15.4" r="1.7" fill="currentColor"/>',
});
