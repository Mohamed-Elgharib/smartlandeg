import { defineWorld } from '../types';

/**
 * Field Notes — an agronomist's desk at the edge of the crop, at dusk.
 * Moss and olive-brown shade, one amber lamp.
 */
export default defineWorld({
  scheme: 'dark',
  colors: {
    bg: '#25240f',
    surface: '#333119',
    ink: '#fbf3df',
    muted: '#d3c79f',
    line: '#504c2a',
    accent: '#f2a93b',
    accentInk: '#2a1903',
  },
  display: 'serif',
  // A notebook, open, with a leaf standing up out of it.
  glyph:
    '<path d="M12 12.2C7.6 9.6 7.4 4.8 12 1.2C16.6 4.8 16.4 9.6 12 12.2Z" fill="currentColor"/><path d="M1.6 11.4C5.4 10.4 9 11.4 11.2 14V22.2C8.6 20.2 5.2 19.6 1.6 20.4ZM22.4 11.4C18.6 10.4 15 11.4 12.8 14V22.2C15.4 20.2 18.8 19.6 22.4 20.4Z" fill="currentColor"/>',
});
