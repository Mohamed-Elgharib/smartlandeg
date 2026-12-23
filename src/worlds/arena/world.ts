import { defineWorld } from '../types';

/**
 * Arena — a silicon and potassium "immunity booster" in strong label blue.
 * The label is an open bean field under streaked cloud with a crowned shield
 * hung over it; here the field becomes an arena, its rows curving round the
 * shield like stands.
 */
export default defineWorld({
  scheme: 'dark',
  colors: {
    bg: '#0a5596',
    surface: '#0d63ab',
    ink: '#ffffff',
    muted: '#d3e7f7',
    line: '#3583c1',
    accent: '#a6dc5a',
    accentInk: '#0c2f12',
  },
  display: 'grotesk',
  glyph:
    '<path d="M3 7.6C4.6 10 7 10 8.4 8.8 9.8 7.8 10.8 7.2 12 6 13.2 7.2 14.2 7.8 15.6 8.8 17 10 19.4 10 21 7.6 21.6 15 19 20.6 12 23.4 5 20.6 2.4 15 3 7.6ZM12.2 5.2C11.8 2.6 13.6.8 17 .6 16.8 3.6 15 5.2 12.2 5.2ZM11.4 5.2C9.2 5.2 7.8 4 7.4 1.8 9.8 1.8 11.2 3 11.4 5.2Z" fill="currentColor"/>',
  words: [{ text: 'IMMUNITY BOOSTER', lang: 'en' }],
});
