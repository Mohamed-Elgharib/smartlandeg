import { defineWorld } from '../types';

/**
 * Research — the laboratory at night.
 * Indigo walls, a full moon over the valley, and everything lit by the mint glow
 * of a nutrient solution; the logo's orange sun turns up as the grow lamp.
 */
export default defineWorld({
  scheme: 'dark',
  colors: {
    bg: '#14183f',
    surface: '#1e2459',
    ink: '#f2f5ff',
    muted: '#bcc6ee',
    line: '#363e86',
    accent: '#6ff0cf',
    accentInk: '#0a2b33',
  },
  display: 'grotesk',
  glyph:
    '<path fill-rule="evenodd" d="M8.2 2h7.6a1.1 1.1 0 0 1 0 2.2h-.5v4.6l5.3 9.5c1.1 2-.2 3.7-2.3 3.7H5.7c-2.1 0-3.4-1.7-2.3-3.7l5.3-9.5V4.2h-.5a1.1 1.1 0 0 1 0-2.2ZM9.7 14a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Zm4.5 2.6a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4Z" fill="currentColor"/>',
});
