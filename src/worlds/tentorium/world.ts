import { defineWorld } from '../types';

/**
 * Tentorium — high-zinc feed for flowering, in a leaf-green label.
 * A garden at bee height: white strawberry blossom, yellow pollen, green light.
 */
export default defineWorld({
  scheme: 'dark',
  colors: {
    bg: '#24511a',
    surface: '#2f6322',
    ink: '#f7fbef',
    muted: '#cfe3b8',
    line: '#4b8236',
    accent: '#f0d53a',
    accentInk: '#28370a',
  },
  display: 'rounded',
  glyph:
    '<g fill="currentColor"><path fill-rule="evenodd" d="M12 8.6A3.4 3.4 0 1 0 12 15.4A3.4 3.4 0 1 0 12 8.6ZM12 10.4A1.6 1.6 0 1 1 12 13.6A1.6 1.6 0 1 1 12 10.4Z"/><ellipse cx="12" cy="4.9" rx="3.1" ry="3.4"/><ellipse cx="12" cy="4.9" rx="3.1" ry="3.4" transform="rotate(72 12 12)"/><ellipse cx="12" cy="4.9" rx="3.1" ry="3.4" transform="rotate(144 12 12)"/><ellipse cx="12" cy="4.9" rx="3.1" ry="3.4" transform="rotate(216 12 12)"/><ellipse cx="12" cy="4.9" rx="3.1" ry="3.4" transform="rotate(288 12 12)"/></g>',
  words: [{ text: 'HIGH ZINC FERTILIZER TO HELP IN FLOWERING', lang: 'en' }],
});
