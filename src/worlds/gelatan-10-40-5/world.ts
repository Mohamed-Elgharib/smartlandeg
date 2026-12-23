import { defineWorld } from '../types';

/**
 * Gelatan — a high-phosphorus suspension in a white tub with a green lid.
 * The label is all strawberry blossom: white petals, yellow hearts, deep leaves.
 */
export default defineWorld({
  scheme: 'light',
  colors: {
    bg: '#eaf1df',
    surface: '#f8fbf3',
    ink: '#352317',
    muted: '#5d5243',
    line: '#c9d7b8',
    accent: '#326723',
    accentInk: '#f8fbf3',
  },
  display: 'grotesk',
  glyph:
    '<ellipse cx="12" cy="5" rx="3.7" ry="4.2" transform="rotate(0 12 12)" fill="currentColor"/><ellipse cx="12" cy="5" rx="3.7" ry="4.2" transform="rotate(72 12 12)" fill="currentColor"/><ellipse cx="12" cy="5" rx="3.7" ry="4.2" transform="rotate(144 12 12)" fill="currentColor"/><ellipse cx="12" cy="5" rx="3.7" ry="4.2" transform="rotate(216 12 12)" fill="currentColor"/><ellipse cx="12" cy="5" rx="3.7" ry="4.2" transform="rotate(288 12 12)" fill="currentColor"/><circle cx="12" cy="12" r="2.1" fill="currentColor"/>',
  words: [
    { text: 'SUSPENDED CONCENTRATED FERTILIZER', lang: 'en' },
    { text: 'سماد مركز معلق', lang: 'ar' },
    { text: 'تام الذوبان في الماء', lang: 'ar' },
  ],
});
