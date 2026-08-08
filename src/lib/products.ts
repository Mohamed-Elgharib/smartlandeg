import productsData from '~/data/products.json';
import productsArData from '~/data/products.ar.json';
import { getCopy } from '~/i18n/content';
import type { Locale } from '~/i18n/ui';

export interface Nutrient {
  label: string;
  value: number;
}

export interface Section {
  heading: string;
  items: string[];
}

export interface Product {
  name: string;
  slug: string;
  category: string;
  line: 'Fertilizers' | 'Pesticides';
  npk: { n: number; p: number; k: number } | null;
  features: string[];
  components: string[];
  nutrients: Nutrient[];
  sections: Section[];
  image: string | null;
  imageAlt: string;
  legacyUrl: string;
}

/** The Arabic overlay: only the fields that differ, keyed by English slug. */
type Overlay = Partial<Pick<Product, 'name' | 'features' | 'components' | 'nutrients' | 'sections'>>;

const overlays: Record<Locale, Record<string, Overlay>> = {
  en: {},
  ar: productsArData as Record<string, Overlay>,
  fr: {},
};

const base = productsData as Product[];

/**
 * Products in a given locale. Category, analysis figures and imagery are shared
 * across languages; only the written fields are swapped. A product with no
 * translation falls back to English rather than disappearing.
 */
export function getProducts(locale: Locale = 'en'): Product[] {
  const overlay = overlays[locale] ?? {};
  if (!Object.keys(overlay).length) return base;
  return base.map((product) => {
    const t = overlay[product.slug];
    return t ? { ...product, ...t } : product;
  });
}

/** English list — safe for anything language-independent (slugs, counts, NPK). */
export const products = base;

/** Catalogue order: broadest group first, then the specialist lines. */
const CATEGORY_ORDER = [
  'NPK',
  'Liquid Fertilizers',
  'Powder Fertilizers',
  'Foliar Fertilizers',
  'Suspensions',
  'Gel Fertilizers',
  'Super Phosphate',
  'Fertilizers',
  'Pesticides',
];

/**
 * Categories are stored in English because they are also the filter key in the
 * URL (`?category=NPK`) — a shareable link must not change per language. Only
 * the label is translated.
 *
 * This group was called `NBK` on the WordPress site and through the first build
 * of this one — an Arabic transliteration artifact (Arabic has no /p/, so P is
 * written ب). The products are ordinary N-P-K blends, so the key is `NPK`.
 * `CATEGORY_ALIASES` keeps the old shared links working.
 */
export function getCategories(locale: Locale = 'en') {
  const labels = getCopy(locale).products.categories;
  return CATEGORY_ORDER.filter((name) => base.some((p) => p.category === name)).map((name) => ({
    name,
    label: labels[name] ?? name,
    count: base.filter((p) => p.category === name).length,
  }));
}

/**
 * Retired category keys, mapped to their current name. The key is a shareable
 * URL (`/products/?category=…`), so a renamed category must not turn an existing
 * link into an empty catalogue.
 */
export const CATEGORY_ALIASES: Record<string, string> = { NBK: 'NPK' };

export function categoryLabel(name: string, locale: Locale = 'en') {
  return getCopy(locale).products.categories[name] ?? name;
}

export const categories = getCategories('en');

export function getProduct(slug: string, locale: Locale = 'en') {
  return getProducts(locale).find((p) => p.slug === slug);
}

export function relatedProducts(product: Product, locale: Locale = 'en', limit = 3) {
  return getProducts(locale)
    .filter((p) => p.category === product.category && p.slug !== product.slug)
    .slice(0, limit);
}

/**
 * Products whose name states an N-P-K ratio, sorted so the hero ladder reads
 * as a spread across the range rather than a run of near-identical bars.
 */
export function npkLadder(locale: Locale = 'en', limit = 9) {
  const dominance = (x: NonNullable<Product['npk']>) => Math.max(x.n, x.p, x.k) - Math.min(x.n, x.p, x.k);
  return getProducts(locale)
    .filter((p) => p.npk)
    .sort((a, b) => dominance(b.npk!) - dominance(a.npk!))
    .slice(0, limit);
}

/**
 * A component line that only restates a parsed nutrient row — `Boron: 0.2%`.
 * Matched so the composition table can show the parsed rows without silently
 * dropping the lines that carry something else.
 */
const RESTATES_A_NUTRIENT = /^\s*.+?:\s*[\d.]+\s*%\s*$/;

/**
 * Components worth printing under the analysis table: the source of an element,
 * a carrier, "rich in free amino acids" — anything that is not just the figure
 * above repeated as prose.
 */
export function compositionNotes(product: Pick<Product, 'components'>) {
  return product.components.filter((line) => !RESTATES_A_NUTRIENT.test(line));
}

/** Nutrient shares as percentages of the declared N+P+K total. */
export function npkShares(npk: NonNullable<Product['npk']>, labels?: { n: string; p: string; k: string }) {
  const total = npk.n + npk.p + npk.k || 1;
  const names = labels ?? { n: 'Nitrogen', p: 'Phosphorus', k: 'Potassium' };
  return [
    { key: 'N' as const, label: names.n, value: npk.n, share: (npk.n / total) * 100, color: 'var(--series-n)' },
    { key: 'P' as const, label: names.p, value: npk.p, share: (npk.p / total) * 100, color: 'var(--series-p)' },
    { key: 'K' as const, label: names.k, value: npk.k, share: (npk.k / total) * 100, color: 'var(--series-k)' },
  ];
}

/** Every product image, resolved for Astro's image pipeline.
    `import.meta.glob` is a build-time transform, so this path must stay
    literal and relative — the `~` alias is not resolved here. */
export const productImages = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/products/*.{png,jpg,jpeg,webp,avif}',
  { eager: true },
);

export function productImage(product: Pick<Product, 'image'>) {
  if (!product.image) return null;
  const match = Object.entries(productImages).find(([path]) => path.endsWith(`/${product.image}`));
  return match?.[1].default ?? null;
}
