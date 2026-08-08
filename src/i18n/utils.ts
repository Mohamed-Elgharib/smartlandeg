import { ui, languages, defaultLocale, enabledLocales, type Locale, type UIKey } from './ui';

/**
 * The deployment's base path, without a trailing slash: '' on Netlify, where
 * the site is at the root, '/website' on a GitHub Pages project site.
 *
 * Astro rewrites the asset URLs it generates itself, but not hrefs written by
 * hand — so every internal link goes through `withBase()`.
 */
const BASE = import.meta.env.BASE_URL.replace(/\/+$/, '');

/** Prefixes a root-relative path with the deployment base. */
export function withBase(path: string): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${BASE}${clean}`;
}

/** Removes the base again, so path logic can work in site-relative terms. */
export function stripBase(pathname: string): string {
  if (!BASE || !pathname.startsWith(BASE)) return pathname;
  return pathname.slice(BASE.length) || '/';
}

/** `/ar/products/` -> `ar`; anything unprefixed is the default locale. */
export function getLocale(url: URL): Locale {
  const [, first] = stripBase(url.pathname).split('/');
  return first in languages ? (first as Locale) : defaultLocale;
}

/**
 * Returns a `t()` bound to a locale. Missing keys fall back to English so a
 * half-translated locale degrades to mixed text rather than to blanks.
 */
export function useTranslations(locale: Locale) {
  return function t(key: UIKey): string {
    const table = ui[locale] as Partial<Record<UIKey, string>>;
    return table[key] ?? ui[defaultLocale][key];
  };
}

/** Prefixes a root-relative path with the locale, except for the default. */
export function localizePath(path: string, locale: Locale): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  return withBase(locale === defaultLocale ? clean : `/${locale}${clean}`);
}

/**
 * Strips the locale prefix, so the switcher can stay on the current page.
 * Base-aware: the pathname it receives at runtime carries the base, but the
 * result is site-relative because `localizePath` puts the base back on.
 */
export function stripLocale(pathname: string): string {
  const [, first, ...rest] = stripBase(pathname).split('/');
  return first in languages ? `/${rest.join('/')}` : stripBase(pathname);
}

export function dirFor(locale: Locale): 'ltr' | 'rtl' {
  return languages[locale].dir;
}

/**
 * getStaticPaths entries for the `[...locale]` routes: one per enabled locale,
 * with the default locale mapping to an undefined segment so it stays at the
 * site root (`/about/`, not `/en/about/`).
 */
export function localeParams() {
  return enabledLocales.map((locale) => ({
    params: { locale: locale === defaultLocale ? undefined : locale },
    props: { locale },
  }));
}

/** Same, crossed with a list of items — for `[...locale]/products/[slug]`. */
export function localeParamsFor<T>(items: T[], toParams: (item: T) => Record<string, string>) {
  return enabledLocales.flatMap((locale) =>
    items.map((item) => ({
      params: { locale: locale === defaultLocale ? undefined : locale, ...toParams(item) },
      props: { locale, item },
    })),
  );
}

export { languages, defaultLocale, enabledLocales };
export type { Locale };
