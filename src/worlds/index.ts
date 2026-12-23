import type { AstroComponentFactory } from 'astro/runtime/server/index.js';
import type { Product } from '~/lib/products';
import type { World } from './types';

export { worldStyle } from './style';

/**
 * Every folder in here named after a product slug is that product's world.
 * `import.meta.glob` is a build-time transform, so these paths stay literal.
 * Folders starting with `_` are shared parts, not worlds.
 */
const configs = import.meta.glob<{ default: World }>('./*/world.ts', { eager: true });
const heroes = import.meta.glob<{ default: AstroComponentFactory }>('./*/Hero.astro', { eager: true });
const motifs = import.meta.glob<{ default: AstroComponentFactory }>('./*/Motif.astro', { eager: true });

const slugOf = (path: string) => path.split('/')[1];

function bySlug<T>(modules: Record<string, { default: T }>) {
  return Object.fromEntries(
    Object.entries(modules)
      .filter(([path]) => !slugOf(path).startsWith('_'))
      .map(([path, mod]) => [slugOf(path), mod.default]),
  );
}

const worldBySlug = bySlug(configs);
const heroBySlug = bySlug(heroes);
const motifBySlug = bySlug(motifs);

/**
 * The house world: Smart Land's own valley green. A product without a folder
 * of its own still gets a complete, themed page — just not a drawn one.
 */
const house: World = {
  scheme: 'dark',
  colors: {
    bg: '#0c2a21',
    surface: '#143c30',
    ink: '#f1f2ee',
    muted: '#b9c9c0',
    line: '#24463a',
    accent: '#a8c93b',
    accentInk: '#071a14',
  },
  display: 'grotesk',
  glyph: '<path d="M12 2C7 6 5 10 5 14a7 7 0 0 0 14 0c0-4-2-8-7-12Z" fill="currentColor"/>',
};

export interface ResolvedWorld extends World {
  slug: string;
  /** False for the house fallback — no scenes of its own. */
  drawn: boolean;
  Hero: AstroComponentFactory | null;
  Motif: AstroComponentFactory | null;
}

/**
 * A site page's world lives in a folder named `page-<key>` — `page-home`,
 * `page-research` — beside the product worlds, under the same contract.
 */
export type PageKey = 'home' | 'products' | 'research' | 'services' | 'about' | 'notes' | 'careers' | 'contact' | 'lost';

export function getPageWorld(key: PageKey): ResolvedWorld {
  return getWorld({ slug: `page-${key}` });
}

export function getWorld(product: Pick<Product, 'slug'>): ResolvedWorld {
  const own = worldBySlug[product.slug];
  return {
    ...(own ?? house),
    slug: product.slug,
    drawn: Boolean(own),
    Hero: heroBySlug[product.slug] ?? null,
    Motif: motifBySlug[product.slug] ?? null,
  };
}

/** Product slugs that have a drawn world. */
export const drawnWorlds = Object.keys(worldBySlug)
  .filter((slug) => !slug.startsWith('page-'))
  .sort();
