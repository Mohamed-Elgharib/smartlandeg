import { defineWorld } from '../types';

/**
 * Smart Tarbrem — a high-nitrogen growth booster in a white jerrycan.
 * The label is a forest after dark: one broad leaf rising like a hill out of the
 * black, rain standing on it in bright green beads.
 */
export default defineWorld({
  scheme: 'dark',
  colors: {
    bg: '#07150f',
    surface: '#10261a',
    ink: '#f1f8ec',
    muted: '#b5cdb0',
    line: '#264a30',
    accent: '#6fb353',
    accentInk: '#07190d',
  },
  display: 'rounded',
  glyph:
    '<path d="M10.9 22V13.4C5.6 13.6 2.4 10.4 2 4.6C7.4 4.6 10.8 7 11.8 11.2C12.4 6 15.8 2.6 22 2C22 9 18.6 12.8 13.1 13.3V22Z" fill="currentColor"/>',
  words: [{ text: 'HIGH NITROGEN VEGETATIVE GROWTH BOOSTER', lang: 'en' }],
});
