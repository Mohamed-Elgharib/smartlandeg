import { defineWorld } from '../types';

/**
 * Tentorium Potassium — potassium formate for fruit colour, in a lilac label.
 * A plum orchard at moonrise: the evening after Tentorium's flowering garden.
 */
export default defineWorld({
  scheme: 'dark',
  colors: {
    bg: '#2a1c42',
    surface: '#372652',
    ink: '#f5f3fd',
    muted: '#cdc5e6',
    line: '#574279',
    accent: '#cfc8f2',
    accentInk: '#2a1638',
  },
  display: 'grotesk',
  glyph:
    '<path fill-rule="evenodd" d="M11.4 7.6C6.6 5.6 3 9 3 13.8C3 18.8 6.8 22.4 11.4 22.4S19.8 18.8 19.8 13.8C19.8 9 16.2 5.6 11.4 7.6ZM8 10.4C6.4 11 5.6 12.4 5.6 14.2C5.6 15 6.8 15 6.9 14.2C7.1 12.8 7.6 12 8.6 11.5C9.4 11.1 8.8 10.1 8 10.4Z" fill="currentColor"/><path d="M11.6 6.8C11.6 3.4 14.6 1.4 20 1.8C19.4 5.8 15.8 7.4 11.6 6.8Z" fill="currentColor"/>',
  words: [
    { text: 'POTASSIUM FORMATE FROM THE RICHEST POTASSIUM SOURCES FOR FRUIT COLOR ENHANCEMENT', lang: 'en' },
  ],
});
