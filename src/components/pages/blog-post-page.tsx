import type { ReactNode } from 'react';
import { Link } from '@/components/app-link';
import { CategoryBadge } from '@/components/category-badge';
import { Comments } from '@/components/comments';
import { getMessages, localizedPath, type Locale } from '@/i18n';
import { formatDate, withBase } from '@/lib/paths';
import { findTranslation, getPost, getPosts, renderMdx } from '@/lib/posts';

export async function BlogPostPage({ locale, slug }: { locale: Locale; slug: string }) {
  const t = getMessages(locale);
  const post = getPost(locale, slug);

  if (!post) {
    return (
      <div className="mx-auto w-full max-w-3xl px-4 py-20 text-center sm:px-6">
        <div className="pixel-panel p-8">
          <h1 className="font-pixel text-3xl">{t['blog.postNotFound']}</h1>
          <p className="mt-3 text-ink-soft">404</p>
          <Link to={localizedPath(locale, 'blog')} className="pixel-btn mt-6 no-underline">
            ← {t['blog.backToBlog']}
          </Link>
        </div>
      </div>
    );
  }

  const Content = await renderMdx(post);
  const all = getPosts(locale);
  const index = all.findIndex((item) => item.slug === post.slug);
  const newer = index > 0 ? all[index - 1] : undefined;
  const older = index >= 0 && index < all.length - 1 ? all[index + 1] : undefined;
  const translation = findTranslation(locale, post.translationKey, locale === 'zh' ? 'en' : 'zh');

  const mdxComponents = {
    img: (props: Record<string, unknown>) => {
      const rawSrc = typeof props.src === 'string' ? props.src : '';
      const alt = typeof props.alt === 'string' ? props.alt : '';
      const src =
        rawSrc.startsWith('/images/') || rawSrc.startsWith('images/') ? withBase(rawSrc) : rawSrc;
      return (
        <figure>
          <img src={src} alt={alt} loading="lazy" decoding="async" />
          {alt ? (
            <figcaption className="mt-2 font-pixel text-xs text-ink-muted">{alt}</figcaption>
          ) : null}
        </figure>
      );
    },
    a: (props: Record<string, unknown>) => {
      const href = typeof props.href === 'string' ? props.href : '#';
      const external = /^https?:\/\//.test(href);
      return (
        <a href={href} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}>
          {props.children as ReactNode}
        </a>
      );
    },
  };

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-4 pt-10 sm:px-6 sm:pt-14">
      <article>
        <header className="mx-auto max-w-3xl">
          <Link
            to={localizedPath(locale, 'blog')}
            className="font-pixel text-xs text-ink-muted no-underline hover:text-ink"
          >
            ← {t['blog.backToBlog']}
          </Link>

          <div className="mt-5 flex flex-wrap items-center gap-2">
            <CategoryBadge category={post.category} locale={locale} link />
            <span className="font-pixel text-xs text-ink-muted">
              {formatDate(post.date, locale)}
            </span>
            <span aria-hidden="true" className="text-ink-muted">
              ·
            </span>
            <span className="font-pixel text-xs text-ink-muted">
              {post.readingMinutes} {t['blog.readTime']}
            </span>
            {post.featured ? (
              <span className="pixel-tag bg-butter">★ {t['blog.featured']}</span>
            ) : null}
          </div>

          <h1 className="mt-4 font-pixel text-3xl leading-snug sm:text-4xl sm:leading-snug">
            {post.title}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-ink-soft">{post.summary}</p>

          {translation ? (
            <p className="mt-4 inline-flex items-center gap-2 border-2 border-ink bg-sky/70 px-3 py-1.5 font-pixel text-xs">
              <span aria-hidden="true">文/A</span>
              <Link
                to={localizedPath(locale === 'zh' ? 'en' : 'zh', `blog/${translation.slug}`)}
                className="pixel-link text-ink"
              >
                {locale === 'zh' ? 'Read this post in English' : '用中文阅读这篇文章'}
              </Link>
            </p>
          ) : null}

          {post.cover ? (
            <figure className="mt-7">
              <img
                src={withBase(post.cover)}
                alt={post.coverAlt ?? post.title}
                width={1536}
                height={864}
                className="pixelated w-full border-2 border-ink bg-paper-deep object-cover shadow-pixel"
              />
            </figure>
          ) : null}
        </header>

        <div className="mx-auto mt-10 grid max-w-6xl gap-10 lg:grid-cols-[minmax(0,1fr)_240px] lg:items-start">
          <div className="prose-pixel mx-auto w-full max-w-3xl min-w-0">
            <Content components={mdxComponents} />

            <div className="mt-10 flex flex-wrap items-center gap-2 border-t-2 border-dashed border-ink pt-5">
              <span className="font-pixel text-xs text-ink-muted">{t['blog.tagLabel']}:</span>
              {post.tags.map((tag) => (
                <span key={tag} className="pixel-tag bg-cream">
                  #{tag}
                </span>
              ))}
            </div>

            <nav aria-label="post navigation" className="mt-8 grid gap-4 sm:grid-cols-2">
              {older ? (
                <Link
                  to={localizedPath(locale, `blog/${older.slug}`)}
                  className="pixel-card p-4 no-underline"
                >
                  <span className="font-pixel text-xs text-ink-muted">← {t['blog.prev']}</span>
                  <span className="mt-1 block font-pixel text-base text-ink">{older.title}</span>
                </Link>
              ) : (
                <span />
              )}
              {newer ? (
                <Link
                  to={localizedPath(locale, `blog/${newer.slug}`)}
                  className="pixel-card p-4 text-right no-underline"
                >
                  <span className="font-pixel text-xs text-ink-muted">{t['blog.next']} →</span>
                  <span className="mt-1 block font-pixel text-base text-ink">{newer.title}</span>
                </Link>
              ) : null}
            </nav>

            <Comments locale={locale} />
          </div>

          {post.toc.length > 0 ? (
            <aside className="hidden lg:sticky lg:top-24 lg:block">
              <div className="pixel-panel-sm bg-cream p-4">
                <p className="font-latin-pixel text-[11px] tracking-widest text-ink-muted">TOC</p>
                <p className="mt-1 font-pixel text-sm">{t['blog.toc']}</p>
                <ul className="mt-3 flex flex-col gap-2 border-t-2 border-dashed border-ink pt-3">
                  {post.toc.map((item) => (
                    <li key={item.id} className={item.level === 3 ? 'pl-3' : ''}>
                      <a
                        href={`#${item.id}`}
                        className="font-pixel text-xs leading-snug text-ink-soft no-underline hover:text-ink hover:underline"
                      >
                        {item.level === 2 ? '▪ ' : '· '}
                        {item.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          ) : null}
        </div>
      </article>
    </div>
  );
}
