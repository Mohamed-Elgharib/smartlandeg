import { defineWorld } from '../types';

/**
 * Solem — a general plant nutrient in a cream label.
 * Early morning: a burnt-orange sun, a cream sky, one oak and a long meadow.
 */
export default defineWorld({
  scheme: 'light',
  colors: {
    bg: '#fbecc6',
    surface: '#fff6df',
    ink: '#3a2410',
    muted: '#6b4f2c',
    line: '#e6cf98',
    accent: '#b84a14',
    accentInk: '#fff8e8',
  },
  display: 'rounded',
  glyph:
    '<circle cx="12" cy="12" r="5" fill="currentColor"/><g stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 1.8V4M12 20V22.2M1.8 12H4M20 12H22.2M4.8 4.8L6.3 6.3M17.7 17.7L19.2 19.2M4.8 19.2L6.3 17.7M17.7 6.3L19.2 4.8"/></g>',
  words: [{ text: 'general plant nutrient', lang: 'en' }],
});
