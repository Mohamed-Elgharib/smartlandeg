import { defineWorld } from '../types';

/**
 * Nigromate Plus — liquid potassium for fruit.
 * The label wraps the jug in one loud green, with strawberries hanging ripe
 * beside white capitals.
 */
export default defineWorld({
  scheme: 'dark',
  colors: {
    bg: '#1b6420',
    surface: '#227528',
    ink: '#ffffff',
    muted: '#d6f0c8',
    line: '#45974a',
    accent: '#ffd95e',
    accentInk: '#3a1408',
  },
  display: 'rounded',
  glyph:
    '<path d="M12 8C16.500 5.800 20.500 7.800 20.300 12C20.100 16.600 15.600 21.400 12 23C8.400 21.400 3.900 16.600 3.700 12C3.500 7.800 7.500 5.800 12 8Z" fill="currentColor"/><path d="M12 6.600C9.500 6.900 7 6 5.600 3.600C7.700 2.900 9.600 3.200 11 4.300L11.300 1H12.700L13 4.300C14.400 3.200 16.300 2.900 18.400 3.600C17 6 14.500 6.900 12 6.600Z" fill="currentColor"/>',
  words: [{ text: 'HIGH POTASSIUM FERTILIZER TO INCREASE FRUIT QUALITY AND SIZE', lang: 'en' }],
});
