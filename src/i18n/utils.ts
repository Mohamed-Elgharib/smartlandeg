import { ui, languages, defaultLocale, enabledLocales, type Locale, type UIKey } from './ui';

/** `/ar/products/` -> `ar`; anything unprefixed is the default locale. */
export function getLocale(url: URL): Locale {
  const [, first] = url.pathname.split('/');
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
  return locale === defaultLocale ? clean : `/${locale}${clean}`;
}

/** Strips the locale prefix, so the switcher can stay on the current page. */
export function stripLocale(pathname: string): string {
  const [, first, ...rest] = pathname.split('/');
  return first in languages ? `/${rest.join('/')}` : pathname;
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
