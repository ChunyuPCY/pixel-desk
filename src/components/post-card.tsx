import { Link } from '@/components/app-link';
import { CategoryBadge } from '@/components/category-badge';
import { getMessages, localizedPath, type Locale } from '@/i18n';
import { formatDate, withBase } from '@/lib/paths';
import type { PostMeta } from '@/lib/posts';

export function PostCard({
  post,
  locale,
  compact = false,
}: {
  post: PostMeta;
  locale: Locale;
  compact?: boolean;
}) {
  const t = getMessages(locale);
  const href = localizedPath(locale, `blog/${post.slug}`);

  return (
    <article className="pixel-card group h-full overflow-hidden">
      {post.cover ? (
        <Link to={href} className="block border-b-2 border-ink bg-paper-deep no-underline">
          <div className={`overflow-hidden ${compact ? 'aspect-[16/9]' : 'aspect-[16/9]'}`}>
            <img
              src={withBase(post.cover)}
              alt={post.coverAlt ?? post.title}
              loading="lazy"
              decoding="async"
              className="pixelated h-full w-full object-cover transition-transform duration-200 image-render-pixelated group-hover:scale-[1.02]"
            />
          </div>
        </Link>
      ) : (
        <div
          aria-hidden="true"
          className="checker-bg flex aspect-[16/9] items-center justify-center border-b-2 border-ink"
        >
          <span className="latin-pixel border-2 border-ink bg-cream px-3 py-1 text-xs shadow-pixel-sm">
            {post.category.toUpperCase()}
          </span>
        </div>
      )}

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex flex-wrap items-center gap-2">
          <CategoryBadge category={post.category} locale={locale} />
          <span className="font-pixel text-xs text-ink-muted">{formatDate(post.date, locale)}</span>
          {post.featured ? (
            <span className="pixel-tag bg-butter">★ {t['blog.featured']}</span>
          ) : null}
        </div>

        <h3 className="font-pixel text-xl leading-snug">
          <Link
            to={href}
            className="text-ink no-underline decoration-tomato decoration-4 underline-offset-4 hover:underline"
          >
            {post.title}
          </Link>
        </h3>

        <p className="text-[15px] leading-relaxed text-ink-soft">{post.summary}</p>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-2">
          <div className="flex flex-wrap gap-1.5">
            {post.tags.slice(0, 3).map((tag) => (
              <span key={tag} className="font-pixel text-[11px] text-ink-muted">
                #{tag}
              </span>
            ))}
          </div>
          <span className="font-pixel text-xs text-ink-muted">
            {post.readingMinutes} {t['blog.readTime']}
          </span>
        </div>
      </div>
    </article>
  );
}
