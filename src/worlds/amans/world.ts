import { defineWorld } from '../types';

/**
 * Amans — seaweed extract in a paper pouch.
 * The label is three flat things: pale water-blue, one orange sun, brown soil,
 * tied with a green band. The hero is where the seaweed comes from; the motif is
 * where it goes.
 */
export default defineWorld({
  scheme: 'light',
  colors: {
    bg: '#eeeae0',
    surface: '#f9f6ee',
    ink: '#2a2420',
    muted: '#66564a',
    line: '#d6cebd',
    accent: '#22692f',
    accentInk: '#ffffff',
  },
  display: 'grotesk',
  // a frond
  glyph:
    '<path d="M10.8 23C10.8 17 13.2 14 12.9 9.5C12.7 6.5 11.3 4.3 12 1C14.6 4 15.2 7 14.9 10C14.6 14.5 13.2 17 13.2 23Z" fill="currentColor"/><path d="M12.4 19C8 19 4.6 16.5 4 12C8.4 12.3 11.6 14.5 12.4 19ZM12.8 15.5C13.5 11.5 16.5 9.2 20.6 9C20.2 13 17.3 15.5 12.8 15.5ZM12.6 11C9 10.6 6.4 8.3 6 4.6C9.7 5 12.2 7.3 12.6 11Z" fill="currentColor"/>',
  words: [
    { text: 'RICHER HARVESTS STRONGER ROOTS', lang: 'en' },
    { text: 'SEAWEED EXTRACT', lang: 'en' },
  ],
});
