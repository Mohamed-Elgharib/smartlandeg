import { defineWorld } from '../types';

/**
 * Smartfruits — a liquid for fruit colour and firmness, in a cream-and-red label.
 * The world is the inside of a strawberry row: red panels, cream air, green leaf.
 */
export default defineWorld({
  scheme: 'dark',
  colors: {
    bg: '#7d1019',
    surface: '#921722',
    ink: '#fff7e6',
    muted: '#f6d3c0',
    line: '#b23a40',
    accent: '#f9e3b0',
    accentInk: '#6b0d15',
  },
  display: 'grotesk',
  glyph:
    '<path fill-rule="evenodd" d="M12 6.6C9.8 5.4 4 6 4 11.4C4 16.4 9 21.4 12 22.6C15 21.4 20 16.4 20 11.4C20 6 14.2 5.4 12 6.6ZM8.6 11.2A1.1 1.1 0 1 0 8.6 13.4A1.1 1.1 0 1 0 8.6 11.2ZM15.4 11.2A1.1 1.1 0 1 0 15.4 13.4A1.1 1.1 0 1 0 15.4 11.2ZM12 15.4A1.1 1.1 0 1 0 12 17.6A1.1 1.1 0 1 0 12 15.4Z" fill="currentColor"/><path d="M12 5.6C10.4 5.6 7.6 4.8 6.6 2.4C9 1.8 10.8 2.6 12 4C13.2 2.6 15 1.8 17.4 2.4C16.4 4.8 13.6 5.6 12 5.6Z" fill="currentColor"/>',
  words: [
    { text: 'NITROGEN- AND CALCIUM-RICH FERTILIZER FOR VIBRANT COLOR AND FRUIT DEVELOPMENT', lang: 'en' },
  ],
});
