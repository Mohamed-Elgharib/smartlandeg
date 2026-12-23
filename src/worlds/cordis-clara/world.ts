import { defineWorld } from '../types';

/**
 * Cordis Clara — liquid potassium in a deep green label.
 * The label looks up into a fruiting branch, so the world is the inside of the
 * tree: shade, a clearing of light, and fruit that swells where it hangs.
 */
export default defineWorld({
  scheme: 'dark',
  colors: {
    bg: '#0d4326',
    surface: '#155633',
    ink: '#fbf6ea',
    muted: '#c3dcc4',
    line: '#2b7549',
    accent: '#f6a850',
    accentInk: '#3a1604',
  },
  display: 'rounded',
  // the label's emblem: dots that grow, one, two, three
  glyph:
    '<circle cx="3.6" cy="12" r="2.1" fill="currentColor"/><circle cx="10" cy="7.7" r="2.8" fill="currentColor"/><circle cx="10" cy="16.3" r="2.8" fill="currentColor"/><circle cx="18.6" cy="3.9" r="3.5" fill="currentColor"/><circle cx="18.6" cy="12" r="3.5" fill="currentColor"/><circle cx="18.6" cy="20.1" r="3.5" fill="currentColor"/>',
  words: [{ text: 'multi-sources potassium to increase fruit size and quality', lang: 'en' }],
});
