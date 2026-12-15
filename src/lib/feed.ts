import { SITE } from '@/config/site';
import { CATEGORIES, localizedPath, type Locale } from '@/i18n';
import { absoluteUrl } from '@/lib/paths';
import { getPosts } from '@/lib/posts';

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function buildRss(locale: Locale): string {
  const posts = getPosts(locale);
  const title = locale === 'zh' ? `${SITE.title} · 中文` : `${SITE.title} · English`;
  const link = absoluteUrl(locale === 'zh' ? '/' : '/en');
  const items = posts
    .map((post) => {
      const url = absoluteUrl(localizedPath(locale, `blog/${post.slug}`));
      return [
        '<item>',
        `<title>${escapeXml(post.title)}</title>`,
        `<link>${url}</link>`,
        `<guid isPermaLink="true">${url}</guid>`,
        `<pubDate>${new Date(`${post.date}T00:00:00Z`).toUTCString()}</pubDate>`,
        `<description>${escapeXml(post.summary)}</description>`,
        post.tags.map((tag) => `<category>${escapeXml(tag)}</category>`).join(''),
        '</item>',
      ].join('\n');
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
<title>${escapeXml(title)}</title>
<link>${link}</link>
<description>${escapeXml(SITE.description[locale])}</description>
<language>${locale === 'zh' ? 'zh-CN' : 'en'}</language>
<atom:link href="${absoluteUrl(locale === 'zh' ? 'rss.xml' : 'en/rss.xml')}" rel="self" type="application/rss+xml" />
${items}
</channel>
</rss>
`;
}

function sitemapUrl(path: string, alternates: { lang: string; path: string }[]): string {
  const alternatesXml = alternates
    .map(
      (alt) =>
        `<xhtml:link rel="alternate" hreflang="${alt.lang}" href="${absoluteUrl(alt.path)}" />`,
    )
    .join('');
  return `<url><loc>${absoluteUrl(path)}</loc>${alternatesXml}</url>`;
}

export function buildSitemap(): string {
  const urls: string[] = [];
  const staticPaths = ['', 'blog', 'lab', 'about'];

  for (const locale of ['zh', 'en'] as const) {
    for (const p of staticPaths) {
      urls.push(
        sitemapUrl(localizedPath(locale, p), [
          { lang: 'zh-CN', path: localizedPath('zh', p) },
          { lang: 'en', path: localizedPath('en', p) },
        ]),
      );
    }
    for (const category of CATEGORIES) {
      const p = `blog/category/${category}`;
      urls.push(
        sitemapUrl(localizedPath(locale, p), [
          { lang: 'zh-CN', path: localizedPath('zh', p) },
          { lang: 'en', path: localizedPath('en', p) },
        ]),
      );
    }
    for (const device of ['adept', 'keypoint']) {
      const p = `lab/${device}`;
      urls.push(
        sitemapUrl(localizedPath(locale, p), [
          { lang: 'zh-CN', path: localizedPath('zh', p) },
          { lang: 'en', path: localizedPath('en', p) },
        ]),
      );
    }
    for (const post of getPosts(locale)) {
      urls.push(sitemapUrl(localizedPath(locale, `blog/${post.slug}`), []));
    }
  }

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`;
}
