import { defineWorld } from '../types';

/**
 * Cordis Plus — potassium citrate in an earth-brown label full of potatoes.
 * A potato field at the end of the day: ploughed rows running into a low sun.
 */
export default defineWorld({
  scheme: 'dark',
  colors: {
    bg: '#4a2a12',
    surface: '#5f381b',
    ink: '#fff6e4',
    muted: '#ecd2a8',
    line: '#80522c',
    accent: '#f0b650',
    accentInk: '#3b1f08',
  },
  display: 'rounded',
  // one potato, three eyes
  glyph:
    '<path fill-rule="evenodd" d="M8.2 3.6C12 1.6 17.6 3.3 20.2 7.6C22.7 11.9 21.6 17.6 17.4 20C13.2 22.4 8.6 21 5 18.2C1.4 15.4 1.3 7.3 8.2 3.6ZM9 8.2A1.3 1.3 0 1 0 9 10.8A1.3 1.3 0 1 0 9 8.2ZM15.6 10.4A1.3 1.3 0 1 0 15.6 13A1.3 1.3 0 1 0 15.6 10.4ZM10 14.6A1.3 1.3 0 1 0 10 17.2A1.3 1.3 0 1 0 10 14.6Z" fill="currentColor"/>',
  words: [{ text: 'high purity potassium citrate to increase fruit size and quality', lang: 'en' }],
});
