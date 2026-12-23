import { defineWorld } from '../types';

/**
 * Etrowaj Power — seaweed, amino acids and vitamins against stress.
 * The label is a near-black photograph of ribbed leaves beaded with dew, ruled
 * with white lines, a three-petal bloom in a circle at the corner.
 */
export default defineWorld({
  scheme: 'dark',
  colors: {
    bg: '#141d1c',
    surface: '#1f2f27',
    ink: '#f1f6ea',
    muted: '#b9ccb0',
    line: '#3a5238',
    accent: '#a9c46a',
    accentInk: '#14200f',
  },
  display: 'grotesk',
  glyph:
    '<path d="M12 14.500C9.300 11 9.300 5 12 1C14.700 5 14.700 11 12 14.500ZM10.600 14.500C6.900 12.500 5.300 8.500 5.700 3.800C8.600 6 10.400 10 10.600 14.500ZM13.400 14.500C17.100 12.500 18.700 8.500 18.300 3.800C15.400 6 13.600 10 13.400 14.500Z" fill="currentColor"/><path d="M12 14V23M12 20.500C8.500 20.500 6 19 5 16.500M12 20.500C15.500 20.500 18 19 19 16.500" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="4.600" cy="15.600" r="2.300" fill="currentColor"/><circle cx="19.400" cy="15.600" r="2.300" fill="currentColor"/>',
  words: [{ text: 'THE ENERGY DRINK OF YOUR PLANTS', lang: 'en' }],
});
