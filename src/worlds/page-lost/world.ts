import { defineWorld } from '../types';

/**
 * The 404 — a field where nothing was planted: a bare plot on the desert's
 * edge at night, a scarecrow with nothing to guard, a signpost that cannot
 * make up its mind, and one sprout that came up anyway.
 */
export default defineWorld({
  scheme: 'dark',
  colors: {
    bg: '#211c48',
    surface: '#2c2659',
    ink: '#fbf5e6',
    muted: '#cfc6e6',
    line: '#4b4383',
    accent: '#f7c755',
    accentInk: '#2b1d06',
  },
  display: 'grotesk',
  glyph:
    '<path d="M20.6 14.6A9.3 9.3 0 1 1 10.4 2.9a7.4 7.4 0 0 0 10.2 11.7Z" fill="currentColor"/><path d="M17.6 2.6c.4 2.3 1.2 3.1 3.5 3.5-2.3.4-3.1 1.2-3.5 3.5-.4-2.3-1.2-3.1-3.5-3.5 2.3-.4 3.1-1.2 3.5-3.5Z" fill="currentColor"/>',
});
