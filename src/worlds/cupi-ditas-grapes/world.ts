import { defineWorld } from '../types';

/**
 * Cupi-ditas Grapes — the calcium formula for the vineyard, in a cream bucket.
 * The label hangs one blue bunch against a vine post; here it is dusk in that row.
 */
export default defineWorld({
  scheme: 'dark',
  colors: {
    bg: '#2a1442',
    surface: '#391c57',
    ink: '#f7f2fb',
    muted: '#cfc0e0',
    line: '#573a7a',
    accent: '#b79be0',
    accentInk: '#22103a',
  },
  display: 'rounded',
  glyph:
    '<circle cx="7" cy="9.4" r="3" fill="currentColor"/><circle cx="13.2" cy="9.4" r="3" fill="currentColor"/><circle cx="19.2" cy="9.4" r="2.8" fill="currentColor"/><circle cx="10" cy="14.6" r="3" fill="currentColor"/><circle cx="16.2" cy="14.6" r="3" fill="currentColor"/><circle cx="13" cy="19.8" r="3" fill="currentColor"/><path d="M12.6 5.4C12.4 2 15.6 0.6 20 1C19.6 4.6 16.8 6.4 12.6 5.4Z" fill="currentColor"/>',
  words: [
    { text: "DOESN'T CONTAIN NITROGEN", lang: 'en' },
    { text: 'GOOD GREENS GREEN GOODS', lang: 'en' },
    { text: 'Unlock soil balance with our unique fertilizer formula', lang: 'en' },
  ],
});
