import { defineWorld } from '../types';

/**
 * Acthio PHOS — Acthio's phosphorus-rich sister. Its label swaps the lemons for
 * a cluster of orange blossom, and its corner square glows gold out of deep
 * green: first light inside a tree in flower.
 */
export default defineWorld({
  scheme: 'dark',
  colors: {
    bg: '#123f29',
    surface: '#1a4f34',
    ink: '#fbf9dc',
    muted: '#c9d9a6',
    line: '#2f6a46',
    accent: '#e6d94a',
    accentInk: '#17351c',
  },
  display: 'rounded',
  glyph:
    '<path d="M12 10.6C8.6 8 8.8 3.4 12 1.2 15.2 3.4 15.4 8 12 10.6Z" fill="currentColor"/><g fill="currentColor"><path transform="rotate(72 12 12.5)" d="M12 10.6C8.6 8 8.8 3.4 12 1.2 15.2 3.4 15.4 8 12 10.6Z"/><path transform="rotate(144 12 12.5)" d="M12 10.6C8.6 8 8.8 3.4 12 1.2 15.2 3.4 15.4 8 12 10.6Z"/><path transform="rotate(216 12 12.5)" d="M12 10.6C8.6 8 8.8 3.4 12 1.2 15.2 3.4 15.4 8 12 10.6Z"/><path transform="rotate(288 12 12.5)" d="M12 10.6C8.6 8 8.8 3.4 12 1.2 15.2 3.4 15.4 8 12 10.6Z"/></g>',
  words: [{ text: 'Giving your plants a shelter from the storm.', lang: 'en' }],
});
