import { defineWorld } from '../types';

/**
 * Fine Cleopatra — powdered super phosphate in an orange-and-amber sack.
 * Harvest at sundown in the Nile valley: ripe wheat, date palms, and powder
 * hanging gold in the last light.
 */
export default defineWorld({
  scheme: 'light',
  colors: {
    bg: '#fff1d6',
    surface: '#fffaf0',
    ink: '#4a1d06',
    muted: '#7d4a22',
    line: '#f2d29a',
    accent: '#c94a08',
    accentInk: '#ffffff',
  },
  display: 'rounded',
  glyph:
    '<path d="M12 22.5C11 19 11 17 12 14.5C13 17 13 19 12 22.5Z M11.4 20C6.5 19.5 4 16.5 4 12C8.5 12.5 11.4 15.2 11.4 20Z M12.6 20C17.5 19.5 20 16.5 20 12C15.5 12.5 12.6 15.2 12.6 20Z M11.4 13C7.5 12.2 5.8 9.5 6.2 5.8C9.8 6.8 11.6 9.2 11.4 13Z M12.6 13C16.5 12.2 18.2 9.5 17.8 5.8C14.2 6.8 12.4 9.2 12.6 13Z M12 8.5C9.8 6 9.8 3.5 12 1C14.2 3.5 14.2 6 12 8.5Z" fill="currentColor"/>',
  words: [
    { text: 'جذور أقوى', lang: 'ar' },
    { text: 'انتاج أكبر', lang: 'ar' },
    { text: 'لكل الزروع', lang: 'ar' },
  ],
});
