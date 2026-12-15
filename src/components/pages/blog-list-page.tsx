import { Link } from '@/components/app-link';
import { PostCard } from '@/components/post-card';
import { CATEGORIES, getMessages, localizedPath, type Category, type Locale } from '@/i18n';
import { getPosts, toMeta } from '@/lib/posts';

export async function BlogListPage({
  locale,
  category,
}: {
  locale: Locale;
  category?: Category | undefined;
}) {
  const t = getMessages(locale);
  const all = getPosts(locale).map(toMeta);
  const posts = category ? all.filter((post) => post.category === category) : all;

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-4 pt-10 sm:px-6 sm:pt-14">
      <header className="max-w-2xl">
        <p className="font-latin-pixel text-[11px] tracking-widest text-ink-muted">BLOG / INDEX</p>
        <h1 className="mt-2 font-pixel text-4xl sm:text-5xl">{t['blog.title']}</h1>
        <p className="mt-3 text-lg text-ink-soft">{t['blog.desc']}</p>
      </header>

      <nav aria-label={t['blog.filterLabel']} className="mt-7 flex flex-wrap gap-2">
        <Link
          to={localizedPath(locale, 'blog')}
          aria-current={!category ? 'page' : undefined}
          className={`pixel-tag no-underline ${
            !category ? 'bg-ink text-cream' : 'bg-cream hover:bg-butter'
          }`}
        >
          {t['blog.all']} · {all.length}
        </Link>
        {CATEGORIES.map((item) => {
          const count = all.filter((post) => post.category === item).length;
          const active = category === item;
          return (
            <Link
              key={item}
              to={localizedPath(locale, `blog/category/${item}`)}
              aria-current={active ? 'page' : undefined}
              className={`pixel-tag no-underline ${
                active ? 'bg-ink text-cream' : 'bg-cream hover:bg-butter'
              }`}
            >
              {t[`categories.${item}.name`]} · {count}
            </Link>
          );
        })}
      </nav>

      {category ? (
        <p className="mt-5 max-w-2xl border-l-4 border-tomato pl-3 text-ink-soft">
          {t[`categories.${category}.desc`]}
        </p>
      ) : null}

      {posts.length > 0 ? (
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} locale={locale} />
          ))}
        </div>
      ) : (
        <div className="pixel-panel-sm mt-8 bg-butter/60 p-6 text-center font-pixel text-sm">
          {t['blog.empty']}
        </div>
      )}
    </div>
  );
}
