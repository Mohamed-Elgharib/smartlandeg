import { defineWorld } from '../types';

/**
 * Aeris Super — a copper-rich powder in a sky-blue pouch.
 * The label is all air: pale halos, a sun made of leaves, cloud over green hills.
 */
export default defineWorld({
  scheme: 'dark',
  colors: {
    bg: '#12397a',
    surface: '#1a4890',
    ink: '#f4f9ff',
    muted: '#c0d6f3',
    line: '#2e5fa9',
    accent: '#8fd14f',
    accentInk: '#0b2a10',
  },
  display: 'rounded',
  glyph:
    '<circle cx="12" cy="12" r="3.3" fill="none" stroke="currentColor" stroke-width="1.9"/><ellipse cx="12" cy="4.3" rx="1.7" ry="2.7" transform="rotate(0 12 12) rotate(32 12 4.3)" fill="currentColor"/><ellipse cx="12" cy="4.3" rx="1.7" ry="2.7" transform="rotate(45 12 12) rotate(32 12 4.3)" fill="currentColor"/><ellipse cx="12" cy="4.3" rx="1.7" ry="2.7" transform="rotate(90 12 12) rotate(32 12 4.3)" fill="currentColor"/><ellipse cx="12" cy="4.3" rx="1.7" ry="2.7" transform="rotate(135 12 12) rotate(32 12 4.3)" fill="currentColor"/><ellipse cx="12" cy="4.3" rx="1.7" ry="2.7" transform="rotate(180 12 12) rotate(32 12 4.3)" fill="currentColor"/><ellipse cx="12" cy="4.3" rx="1.7" ry="2.7" transform="rotate(225 12 12) rotate(32 12 4.3)" fill="currentColor"/><ellipse cx="12" cy="4.3" rx="1.7" ry="2.7" transform="rotate(270 12 12) rotate(32 12 4.3)" fill="currentColor"/><ellipse cx="12" cy="4.3" rx="1.7" ry="2.7" transform="rotate(315 12 12) rotate(32 12 4.3)" fill="currentColor"/>',
  words: [
    { text: 'Fungal protection, garden perfection', lang: 'en' },
    { text: 'Enhances color and flavor in vegetables', lang: 'en' },
    { text: 'Rich with multi-source copper', lang: 'en' },
  ],
});
