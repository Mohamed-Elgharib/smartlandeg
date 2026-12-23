import { defineWorld } from '../types';

/**
 * Fixum — boron and molybdenum for pollination and fruit set.
 * Half the label is an olive-green bookplate with a crest: a round tree with
 * scalloped edge and curling boughs. The other half is an orange tree against a
 * clear sky. The world is the orchard those two halves make together.
 */
export default defineWorld({
  scheme: 'dark',
  colors: {
    bg: '#35592a',
    surface: '#416b33',
    ink: '#fbf6dc',
    muted: '#dfe3b8',
    line: '#628a4c',
    accent: '#f3e9bd',
    accentInk: '#2a4720',
  },
  display: 'serif',
  glyph:
    '<path d="M9.4 3.0a2.6 2.6 0 1 0 5.2 0a2.6 2.6 0 1 0-5.2 0ZM13.5 4.3a2.6 2.6 0 1 0 5.2 0a2.6 2.6 0 1 0-5.2 0ZM15.7 7.6a2.6 2.6 0 1 0 5.2 0a2.6 2.6 0 1 0-5.2 0ZM14.9 11.4a2.6 2.6 0 1 0 5.2 0a2.6 2.6 0 1 0-5.2 0ZM11.6 13.9a2.6 2.6 0 1 0 5.2 0a2.6 2.6 0 1 0-5.2 0ZM7.2 13.9a2.6 2.6 0 1 0 5.2 0a2.6 2.6 0 1 0-5.2 0ZM3.9 11.4a2.6 2.6 0 1 0 5.2 0a2.6 2.6 0 1 0-5.2 0ZM3.1 7.6a2.6 2.6 0 1 0 5.2 0a2.6 2.6 0 1 0-5.2 0ZM5.3 4.3a2.6 2.6 0 1 0 5.2 0a2.6 2.6 0 1 0-5.2 0ZM5.6 8.6a6.4 5.6 0 1 0 12.8 0a6.4 5.6 0 1 0-12.8 0Z" fill="currentColor"/><path d="M10.5 15H13.5L14 21H16.5V23H7.5V21H10Z" fill="currentColor"/>',
  words: [
    { text: 'Increases fruiting and Knots', lang: 'en' },
    { text: 'Increases crop production and quality', lang: 'en' },
  ],
});
