export interface Bookmark {
  url: string;
  slug: string;
}

export const STORAGE_KEY = 'mona-bookmarks';
export const SEPARATOR = ' :: ';
const BASE62 = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';

/** Normalises user input to an absolute http(s) URL, or returns null if invalid. */
export function normalizeUrl(input: unknown): string | null {
  if (typeof input !== 'string') return null;
  const trimmed = input.trim();
  if (!trimmed || /\s/.test(trimmed)) return null;
  const hasScheme = /^[a-z][a-z0-9+.-]*:\/\//i.test(trimmed);
  const candidate = hasScheme ? trimmed : `https://${trimmed.replace(/^\/\//, '')}`;
  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return null;
    if (!parsed.hostname) return null;
    return parsed.toString().replace(/\/$/, '');
  } catch {
    return null;
  }
}

/** Generates a "mona-" slug with 4 base62 characters. */
export function generateSlug(random: () => number = Math.random): string {
  let out = '';
  for (let i = 0; i < 4; i++) {
    out += BASE62[Math.min(BASE62.length - 1, Math.floor(random() * BASE62.length))];
  }
  return `mona-${out}`;
}

function isBookmark(value: unknown): value is Bookmark {
  if (typeof value !== 'object' || value === null) return false;
  const { url, slug } = value as Record<string, unknown>;
  return (
    typeof url === 'string' &&
    typeof slug === 'string' &&
    /^mona-[0-9a-zA-Z]+$/.test(slug) &&
    normalizeUrl(url) !== null
  );
}

/** Parses a raw stored value defensively. Never throws; drops malformed entries. */
export function parseBookmarks(raw: unknown): Bookmark[] {
  if (typeof raw !== 'string' || !raw.trim()) return [];
  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    return [];
  }
  if (!Array.isArray(data)) return [];
  return data
    .filter(isBookmark)
    .map((b) => ({ url: normalizeUrl(b.url) as string, slug: b.slug }));
}

export function serializeBookmarks(bookmarks: Bookmark[]): string {
  return JSON.stringify(bookmarks.map(({ url, slug }) => ({ url, slug })));
}

export function formatBookmark(b: Bookmark): string {
  return `${b.url}${SEPARATOR}${b.slug}`;
}

/** Builds a new bookmark with a slug unique among existing ones. */
export function createBookmark(
  input: string,
  existing: Bookmark[],
  random: () => number = Math.random,
): Bookmark | null {
  const url = normalizeUrl(input);
  if (!url) return null;
  const taken = new Set(existing.map((b) => b.slug));
  let slug = generateSlug(random);
  for (let i = 0; taken.has(slug) && i < 50; i++) slug = generateSlug(random);
  if (taken.has(slug)) return null;
  return { url, slug };
}
