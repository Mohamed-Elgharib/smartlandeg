import { defineWorld } from '../types';

/**
 * Contact — the road to Smart Land at dusk. Aubergine ground, a coral sky, the
 * mailbox by the gate with its flag up and a letter on its way.
 */
export default defineWorld({
  scheme: 'dark',
  colors: {
    bg: '#2b1533',
    surface: '#3a1d43',
    ink: '#fff3ea',
    muted: '#e2c1cb',
    line: '#5d3762',
    accent: '#ff9468',
    accentInk: '#35102a',
  },
  display: 'rounded',
  glyph:
    '<path d="M21.6 2.1 1.9 9.6c-.9.3-.9 1.5-.1 1.9l5.5 2.4L21.6 2.1Z" fill="currentColor"/><path d="M22.4 3.1 9.3 15.2l.5 5.6c.1.9 1.2 1.2 1.7.5l2.5-3.3 4.1 2c.6.3 1.3 0 1.4-.7L22.4 3.1Z" fill="currentColor"/>',
});
