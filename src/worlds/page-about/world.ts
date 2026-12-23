import { defineWorld } from '../types';

/**
 * About — the factory on the desert edge, late in the afternoon.
 * Wheat-coloured ground, terracotta roofs, and the deep green of the land the
 * road runs out to.
 */
export default defineWorld({
  scheme: 'light',
  colors: {
    bg: '#f2dfb8',
    surface: '#fcf1d9',
    ink: '#20382a',
    muted: '#5c5535',
    line: '#e3cc9b',
    accent: '#b2432a',
    accentInk: '#fff5e2',
  },
  display: 'serif',
  // The factory: saw-tooth roof, chimney, open gate.
  glyph:
    '<path fill-rule="evenodd" d="M2.5 20V11.6c0-.8.9-1.3 1.6-.8L8 13.3v-1.7c0-.8.9-1.3 1.6-.8L13.5 13.3V4.5c0-.6.4-1 1-1h3.2c.6 0 1 .4 1 1V11h1.8c.6 0 1 .4 1 1v8c0 .6-.4 1-1 1h-17c-.6 0-1-.4-1-1ZM10 21v-3.2a2 2 0 0 1 4 0V21Z" fill="currentColor"/>',
});
