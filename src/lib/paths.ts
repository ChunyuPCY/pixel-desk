import { SITE } from '@/config/site';

const rawBase = SITE.basePath || '/';
const base = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;

/** Prefix a public asset path with the configured base path (e.g. /pixel-desk/images/x.webp). */
export function withBase(path: string): string {
  if (/^(https?:)?\/\//.test(path) || path.startsWith('data:')) return path;
  if (base !== '/' && path.startsWith(base)) return path;
  const clean = path.replace(/^\/+/, '');
  return `${base}${clean}`;
}

/** Absolute URL on the deployed site (used for canonical links, og tags and giscus theme). */
export function absoluteUrl(path: string): string {
  return `${SITE.origin}${withBase(path)}`;
}

export function basePathname(): string {
  return base;
}

/** Remove the basePath and trailing slash from a pathname for navigation comparisons. */
export function stripBase(pathname: string): string {
  const noBase = pathname.startsWith(base) ? `/${pathname.slice(base.length)}` : pathname;
  if (noBase.length > 1 && noBase.endsWith('/')) return noBase.slice(0, -1);
  return noBase || '/';
}

export function formatDate(date: string, locale: 'zh' | 'en'): string {
  const parsed = new Date(`${date}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return date;
  return new Intl.DateTimeFormat(locale === 'zh' ? 'zh-CN' : 'en-US', {
    year: 'numeric',
    month: locale === 'zh' ? '2-digit' : 'short',
    day: '2-digit',
    timeZone: 'UTC',
  }).format(parsed);
}
