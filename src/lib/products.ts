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

/**
 * The four products the company leads with, in the order it names them. They
 * open the catalogue and have the home page's showcase to themselves.
 */
export const FLAGSHIPS = ['etrowaj', 'jewel', 'amans', 'aeris-super'];

export const isFlagship = (product: Pick<Product, 'slug'>) => FLAGSHIPS.includes(product.slug);

/** Catalogue order: the specialist lines the company is known for first, the commodity N-P-K blends after them. */
const CATEGORY_ORDER = [
  'Liquid Fertilizers',
  'Powder Fertilizers',
  'Foliar Fertilizers',
  'Suspensions',
  'Gel Fertilizers',
  'Super Phosphate',
  'Fertilizers',
  'NPK',
  'Pesticides',
];

/** Flagships first, then category by category; within a group, the order the data gives. */
function inCatalogueOrder(list: Product[]) {
  const rank = (p: Product) => {
    const flag = FLAGSHIPS.indexOf(p.slug);
    if (flag >= 0) return flag;
    const cat = CATEGORY_ORDER.indexOf(p.category);
    return 100 + (cat < 0 ? CATEGORY_ORDER.length : cat);
  };
  return list
    .map((p, i) => ({ p, i }))
    .sort((a, b) => rank(a.p) - rank(b.p) || a.i - b.i)
    .map(({ p }) => p);
}

const base = inCatalogueOrder(productsData as Product[]);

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

/** The four flagships, in the company's order. */
export function getFlagships(locale: Locale = 'en') {
  const all = getProducts(locale);
  return FLAGSHIPS.map((slug) => all.find((p) => p.slug === slug)).filter((p): p is Product => Boolean(p));
}

export function getProduct(slug: string, locale: Locale = 'en') {
  return getProducts(locale).find((p) => p.slug === slug);
}

export function relatedProducts(product: Product, locale: Locale = 'en', limit = 3) {
  return getProducts(locale)
    .filter((p) => p.category === product.category && p.slug !== product.slug)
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

/**
 * The same pack shots lifted off the brand backdrop, so a product can stand in
 * its own world. Generated by `scripts/cutout-products.mjs`; only the PNG
 * sources have one, so callers must handle `null`.
 */
export const productCutouts = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/products-cut/*.png',
  { eager: true },
);

export function productCutout(product: Pick<Product, 'slug'>) {
  const match = Object.entries(productCutouts).find(([path]) => path.endsWith(`/${product.slug}.png`));
  return match?.[1].default ?? null;
}

/** The product after this one in catalogue order, wrapping at the end. */
export function nextProduct(product: Pick<Product, 'slug'>, locale: Locale = 'en') {
  const all = getProducts(locale);
  const i = all.findIndex((p) => p.slug === product.slug);
  return all[(i + 1) % all.length];
}
