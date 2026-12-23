import postsData from '~/data/posts.json';
import postsArData from '~/data/posts.ar.json';
import type { Locale } from '~/i18n/ui';

export interface Post {
  title: string;
  slug: string;
  date: string;
  excerpt: string;
  html: string;
  readingMinutes: number;
  image: string | null;
  imageAlt: string;
  /** True when this locale has no translation and English is being shown. */
  untranslated?: boolean;
}

type Overlay = Partial<Pick<Post, 'title' | 'excerpt' | 'html' | 'readingMinutes'>>;

const overlays: Record<Locale, Record<string, Overlay>> = {
  en: {},
  ar: postsArData as Record<string, Overlay>,
  fr: {},
};

/**
 * Titles and excerpts were exported from WordPress with HTML entities in them
 * (`&hellip;`, `&amp;`, `&#8217;`). They are printed as text, not as markup, so
 * the entities are decoded here once instead of showing up literally on a card.
 */
const ENTITIES: Record<string, string> = { amp: '&', nbsp: ' ', hellip: '…', quot: '"', apos: "'", lt: '<', gt: '>' };
const decode = (text: string) =>
  text.replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (match, code: string) => {
    if (code[0] !== '#') return ENTITIES[code.toLowerCase()] ?? match;
    const point = /^#x/i.test(code) ? parseInt(code.slice(2), 16) : parseInt(code.slice(1), 10);
    return Number.isFinite(point) ? String.fromCodePoint(point) : match;
  });

function plain<T extends Overlay & { imageAlt?: string }>(post: T): T {
  return {
    ...post,
    ...(post.title != null && { title: decode(post.title) }),
    ...(post.excerpt != null && { excerpt: decode(post.excerpt) }),
    ...(post.imageAlt != null && { imageAlt: decode(post.imageAlt) }),
    // Article bodies are trusted markup from the old site, but nothing in them
    // should ever execute: one export arrived with a third-party script appended.
    ...(post.html != null && { html: post.html.replace(/<script\b[\s\S]*?<\/script\s*>/gi, '') }),
  };
}

const base = (postsData as Post[])
  .map(plain)
  .sort((a, b) => b.date.localeCompare(a.date));

/**
 * Posts in a given locale. A post with no translation still appears, marked
 * `untranslated` so the page can say so rather than silently serving English.
 */
export function getPosts(locale: Locale = 'en'): Post[] {
  const overlay = overlays[locale] ?? {};
  if (!Object.keys(overlay).length) return base;
  return base.map((post) => {
    const t = overlay[post.slug];
    return t ? { ...post, ...plain(t) } : { ...post, untranslated: true };
  });
}

export const posts = base;

/** Posts per page in the blog listing. */
export const PAGE_SIZE = 12;

export function getPost(slug: string, locale: Locale = 'en') {
  return getPosts(locale).find((p) => p.slug === slug);
}

/** Next newest posts after the given one, wrapping to the top of the list. */
export function relatedPosts(post: Post, locale: Locale = 'en', limit = 3) {
  const list = getPosts(locale);
  const i = list.findIndex((p) => p.slug === post.slug);
  return [...list.slice(i + 1), ...list.slice(0, i)].slice(0, limit);
}

/** Arabic uses Western digits in Egypt, so `ar-EG` with the Gregorian calendar. */
const DATE_TAGS: Record<Locale, string> = {
  en: 'en-GB',
  ar: 'ar-EG-u-nu-latn-ca-gregory',
  fr: 'fr-FR',
};

export function formatDate(iso: string, locale: Locale = 'en') {
  const tag = DATE_TAGS[locale] ?? DATE_TAGS.en;
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString(tag, {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

/** See the note in products.ts — this path must stay literal and relative. */
export const postImages = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/blog/*.{png,jpg,jpeg,webp,avif}',
  { eager: true },
);

export function postImage(post: Pick<Post, 'image'>) {
  if (!post.image) return null;
  const match = Object.entries(postImages).find(([path]) => path.endsWith(`/${post.image}`));
  return match?.[1].default ?? null;
}
