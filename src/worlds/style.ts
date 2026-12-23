import type { World, WorldDisplay } from './types';

const DISPLAY_STACKS: Record<WorldDisplay, { latin: string; settings: string }> = {
  rounded: { latin: "'Baloo 2 Variable', 'Baloo Bhaijaan 2 Variable', 'Segoe UI', sans-serif", settings: 'normal' },
  // Neither face has Arabic glyphs: Plex Sans Arabic (already on the page, and
  // gated by unicode-range) catches them before a system font can.
  serif: { latin: "'Fraunces Variable', 'IBM Plex Sans Arabic', Georgia, serif", settings: "'SOFT' 100, 'WONK' 1" },
  grotesk: { latin: "'Archivo Variable', 'IBM Plex Sans Arabic', 'Segoe UI', sans-serif", settings: "'wdth' 112" },
};

/**
 * The world as CSS custom properties. Everything on a product page reads these
 * `--w-*` tokens, so a world restyles the whole page by changing seven colours.
 */
export function worldStyle(world: World): string {
  const c = world.colors;
  const type = DISPLAY_STACKS[world.display];
  return [
    `--w-bg:${c.bg}`,
    `--w-surface:${c.surface}`,
    `--w-ink:${c.ink}`,
    `--w-muted:${c.muted}`,
    `--w-line:${c.line}`,
    `--w-accent:${c.accent}`,
    `--w-accent-ink:${c.accentInk}`,
    `--w-display:${type.latin}`,
    `--w-display-settings:${type.settings}`,
  ].join(';');
}
