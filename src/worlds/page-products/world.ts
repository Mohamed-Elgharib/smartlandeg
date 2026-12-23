import { defineWorld } from '../types';

/**
 * The catalogue — the packing shed in the morning. Kraft paper and cream boards,
 * kept quiet so the forty-nine small worlds on the cards do the singing; one
 * leaf green for everything that can be pressed.
 */
export default defineWorld({
  scheme: 'light',
  colors: {
    bg: '#f3e6cb',
    surface: '#fcf5e5',
    ink: '#1f2f1d',
    muted: '#645a3c',
    line: '#e2d1aa',
    accent: '#35783a',
    accentInk: '#fdf8ea',
  },
  display: 'grotesk',
  /* A plain jug with a leaf cut out of it. */
  glyph:
    '<path fill-rule="evenodd" d="M9 1.5h6a1 1 0 0 1 1 1V5h.4C18.9 5.6 20 7.5 20 10v9.5a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V10C4 7.5 5.1 5.6 7.6 5H8V2.5a1 1 0 0 1 1-1ZM12 9c-3.2 2.7-4 5-3 7.2.6 1.3 1.7 2.2 3 2.8 1.3-.6 2.4-1.5 3-2.8 1-2.2.2-4.5-3-7.2Z" fill="currentColor"/>',
});
