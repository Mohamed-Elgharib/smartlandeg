import { defineWorld } from '../types';

/**
 * Smart Lata — phosphoric acid in a white jerrycan.
 * The label is half white paper ruled in fine black lines, half a sunlit leaf seen
 * so close that its yellow veins cross the frame and dew stands on it in domes.
 */
export default defineWorld({
  scheme: 'light',
  colors: {
    bg: '#eff5e2',
    surface: '#fbfdf5',
    ink: '#16210f',
    muted: '#4a5b3c',
    line: '#cfdcb8',
    accent: '#3f7d14',
    accentInk: '#ffffff',
  },
  display: 'grotesk',
  glyph:
    '<path d="M12 1.5C14.2 6.8 19.5 10 19.5 15.2A7.5 7.5 0 0 1 4.5 15.2C4.5 10 9.8 6.8 12 1.5Z" fill="currentColor"/>',
  words: [
    { text: 'جذور أقوى', lang: 'ar' },
    { text: 'لكل الزروع', lang: 'ar' },
  ],
});
