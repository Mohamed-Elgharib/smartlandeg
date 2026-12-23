import { defineWorld } from '../types';

/**
 * Home — Smart Land itself: the valley at sunrise.
 * Everything comes from the mark: its deep green, and the orange sun it holds
 * in the dip between two hills.
 */
export default defineWorld({
  scheme: 'dark',
  colors: {
    bg: '#0a3b22',
    surface: '#0f4a2c',
    ink: '#fdf7e6',
    muted: '#c8dec5',
    line: '#2a6a45',
    accent: '#f7a52c',
    accentInk: '#2b1700',
  },
  display: 'rounded',
  glyph:
    '<rect x="10.9" y="2" width="2.2" height="4" rx="1.1" transform="rotate(-72 12 13)" fill="currentColor"/><rect x="10.9" y="2" width="2.2" height="4" rx="1.1" transform="rotate(-36 12 13)" fill="currentColor"/><rect x="10.9" y="2" width="2.2" height="4" rx="1.1" transform="rotate(0 12 13)" fill="currentColor"/><rect x="10.9" y="2" width="2.2" height="4" rx="1.1" transform="rotate(36 12 13)" fill="currentColor"/><rect x="10.9" y="2" width="2.2" height="4" rx="1.1" transform="rotate(72 12 13)" fill="currentColor"/><path d="M6.9 14.2a5.1 5.1 0 1 1 10.2 0C15.4 15 14 15.8 12 15.8S8.6 15 6.9 14.2Z" fill="currentColor"/><path d="M1.5 16.2C5.4 13.9 8 17.9 12 17.9S18.6 13.9 22.5 16.2V20.4A1.6 1.6 0 0 1 20.9 22H3.1A1.6 1.6 0 0 1 1.5 20.4Z" fill="currentColor"/>',
});
