import { defineWorld } from '../types';

/**
 * Mirabelli 24-24-24 — a balanced suspension in a lime-lidded tub.
 * Down at soil level between two crop rows, the path running off to the light,
 * big drops of feed landing on every leaf.
 */
export default defineWorld({
  scheme: 'dark',
  colors: {
    bg: '#2c1911',
    surface: '#3b241a',
    ink: '#fbf7e6',
    muted: '#d9cdb0',
    line: '#5a3b2b',
    accent: '#cbc540',
    accentInk: '#2a1a08',
  },
  display: 'grotesk',
  glyph:
    '<path d="M12 22C8.5 17.5 8.5 10 12 2C15.5 10 15.5 17.5 12 22Z M9.6 22C4.5 20.5 1.8 16.5 1.5 9.5C6.5 11.5 9.3 15.5 9.6 22Z M14.4 22C19.5 20.5 22.2 16.5 22.5 9.5C17.5 11.5 14.7 15.5 14.4 22Z" fill="currentColor"/>',
  words: [
    { text: 'SUSPENDED CONCENTRATED FERTILIZER', lang: 'en' },
  ],
});
