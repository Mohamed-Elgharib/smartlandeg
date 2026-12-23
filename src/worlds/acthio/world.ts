import { defineWorld } from '../types';

/**
 * Acthio — a stress-relief liquid behind a cream label with lemons on the bough.
 * The emblem is a leaf arch sheltering a drop, so the world is a warm cream
 * shelter with the storm kept outside it.
 */
export default defineWorld({
  scheme: 'light',
  colors: {
    bg: '#f8f5c6',
    surface: '#fdfbe2',
    ink: '#1c3a20',
    muted: '#4a6238',
    line: '#d8d99a',
    accent: '#2f6a33',
    accentInk: '#fbf9d0',
  },
  display: 'rounded',
  glyph:
    '<path d="M2 22C2 13 6 8.4 10.4 8.4c1 0 1.6.6 1.6 1.6-3.2 1.6-4.6 6-4.6 12ZM22 22C22 13 18 8.4 13.6 8.4c-1 0-1.6.6-1.6 1.6 3.2 1.6 4.6 6 4.6 12ZM12 14.2c1.5 2.3 2.2 3.6 2.2 4.9a2.2 2.2 0 0 1-4.4 0c0-1.3.7-2.6 2.2-4.9ZM12 7.4C11.6 4 13.6 1.6 17.2 1.2 17.2 5 15.2 7.2 12 7.4ZM11.2 7.2C8.8 7.2 7.2 5.8 6.8 3.4 9.4 3.4 11 4.8 11.2 7.2Z" fill="currentColor"/>',
  words: [{ text: 'Giving your plants a shelter from the storm.', lang: 'en' }],
});
