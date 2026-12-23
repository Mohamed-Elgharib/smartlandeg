import { defineWorld } from '../types';

/**
 * Cortices CU — copper and chitosan, in the freshest green of the range.
 * A vine pergola in clear morning light, with the label's emblem — three rings
 * closing round one drop — turning behind the bottle like a shield.
 */
export default defineWorld({
  scheme: 'light',
  colors: {
    bg: '#94d692',
    surface: '#abe0a8',
    ink: '#0a331c',
    muted: '#1b4b2c',
    line: '#6fbd70',
    accent: '#14592f',
    accentInk: '#f4fff0',
  },
  display: 'rounded',
  // the emblem: three rings
  glyph:
    '<g fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="5.9"/><circle cx="8.3" cy="14.8" r="5.9"/><circle cx="15.7" cy="14.8" r="5.9"/></g><circle cx="12" cy="12.5" r="2" fill="currentColor"/>',
});
