import { defineWorld } from '../types';

/**
 * Eliquare Plus — boron with molybdenum, the brown-and-cream sibling of Eliquare.
 * The label is cream paper printed in dark soil brown: big pale beets on broken
 * earth, and the same column of fruit tiles and discs.
 */
export default defineWorld({
  scheme: 'light',
  colors: {
    bg: '#f5ecdc',
    surface: '#fcf7ec',
    ink: '#2e1e16',
    muted: '#69503c',
    line: '#dfcfb3',
    accent: '#5a3820',
    accentInk: '#f9f1e1',
  },
  display: 'rounded',
  glyph:
    '<path d="M12 8.500C16.800 7.600 19.500 10.300 18.700 13.500C17.900 16.800 13.600 18 12 23C10.400 18 6.100 16.800 5.300 13.500C4.500 10.300 7.200 7.600 12 8.500Z" fill="currentColor"/><path d="M12 7.600C10.400 5.600 10.400 2.900 12 .6C13.600 2.900 13.600 5.600 12 7.600ZM10.300 7.300C7.600 7.100 5.700 5.300 5.300 2.600C8 2.800 9.900 4.600 10.300 7.300ZM13.700 7.300C16.400 7.100 18.300 5.300 18.700 2.600C16 2.800 14.100 4.600 13.700 7.300Z" fill="currentColor"/>',
  words: [{ text: 'TO PREVENT AND TREAT BORON DEFICIENCY', lang: 'en' }],
});
