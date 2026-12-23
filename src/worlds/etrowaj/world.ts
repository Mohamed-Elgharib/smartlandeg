import { defineWorld } from '../types';

/**
 * Etrowaj — chelated micronutrients with algae.
 * The label sets a pale morning sky over young wheat beside a bottle-green
 * panel, where a lotus grows from a test tube inside a cartouche.
 */
export default defineWorld({
  scheme: 'light',
  colors: {
    bg: '#dcebec',
    surface: '#f0f7f4',
    ink: '#0f3a25',
    muted: '#3c6153',
    line: '#b5d0cd',
    accent: '#12432b',
    accentInk: '#f3f7ea',
  },
  display: 'grotesk',
  glyph:
    '<path d="M12 21C9.500 17 9.300 8 12 1.500C14.700 8 14.500 17 12 21ZM10.300 21C5.500 18.500 3.200 13 3.600 6C7.200 9 9.700 14.500 10.300 21ZM13.700 21C18.500 18.500 20.800 13 20.400 6C16.800 9 14.300 14.500 13.700 21Z" fill="currentColor"/>',
  words: [
    { text: 'LET THE GREEN RIVER FLOW FOREVER', lang: 'en' },
    { text: 'منتج صديق للبيئة', lang: 'ar' },
    { text: 'زيادة كفاءة عملية البناء الضوئي', lang: 'ar' },
  ],
});
