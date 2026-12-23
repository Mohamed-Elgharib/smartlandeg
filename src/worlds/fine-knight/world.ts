import { defineWorld } from '../types';

/**
 * Fine Knight — powdered single super phosphate in a pale steel-blue sack.
 * First light over a walled estate: mist lying in the valley, corn standing
 * guard in ranks, leaf-topped pennants stirring.
 */
export default defineWorld({
  scheme: 'light',
  colors: {
    bg: '#e2e8f6',
    surface: '#f3f6fd',
    ink: '#1f2150',
    muted: '#49527f',
    line: '#bccaea',
    accent: '#3f5fa6',
    accentInk: '#ffffff',
  },
  display: 'serif',
  glyph:
    '<path d="M12 22C8.5 17.5 8.5 10 12 2C15.5 10 15.5 17.5 12 22Z M9.6 22C4.5 20.5 1.8 16.5 1.5 9.5C6.5 11.5 9.3 15.5 9.6 22Z M14.4 22C19.5 20.5 22.2 16.5 22.5 9.5C17.5 11.5 14.7 15.5 14.4 22Z" fill="currentColor"/>',
  words: [
    { text: 'جذور أقوى', lang: 'ar' },
    { text: 'انتاج أكبر', lang: 'ar' },
    { text: 'لكل الزروع', lang: 'ar' },
  ],
});
