import { defineWorld } from '../types';

/**
 * Eliquare — liquid boron in a white jug.
 * The label is white paper and leaf green: a heap of new potatoes beside a
 * column of fruit tiles and discs.
 */
export default defineWorld({
  scheme: 'light',
  colors: {
    bg: '#eef5e3',
    surface: '#fbfdf7',
    ink: '#22330f',
    muted: '#4d6135',
    line: '#cbdcb4',
    accent: '#4f7328',
    accentInk: '#ffffff',
  },
  display: 'rounded',
  glyph:
    '<circle cx="12" cy="15" r="7.2" fill="currentColor"/><path d="M12 7.2C8.300 7.400 6 5.300 5.600 1.800C9.300 1.600 11.700 3.700 12 7.200ZM12 7.200C12.300 3.700 14.700 1.600 18.400 1.800C18 5.300 15.700 7.400 12 7.200Z" fill="currentColor"/>',
  words: [{ text: 'TO PREVENT AND TREAT BORON DEFICIENCY', lang: 'en' }],
});
