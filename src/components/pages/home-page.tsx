import { Link } from '@/components/app-link';
import { PhotoCompare } from '@/components/photo-compare';
import { PostCard } from '@/components/post-card';
import { SITE } from '@/config/site';
import { devices } from '@/data/hardware/adept';
import { getMessages, localizedPath, type Locale } from '@/i18n';
import { withBase } from '@/lib/paths';
import { getPosts, toMeta } from '@/lib/posts';

const marqueeItems = [
  'KEYBOARDS',
  'TERMINAL TOOLS',
  'PIXEL ART',
  'DAILY NOTES',
  'BLENDER',
  'THREE.JS',
  '3D EXPLODED VIEW',
  'WAKU',
  'PASTEL KEYCAPS',
];

export async function HomePage({ locale }: { locale: Locale }) {
  const t = getMessages(locale);
  const posts = getPosts(locale).map(toMeta);
  const latest = posts.slice(0, 3);
  const pixelSrc = withBase('images/photos/desk-01-pixel.webp');
  const realSrc = withBase('images/photos/desk-01-real.webp');

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-4 pt-8 sm:px-6 sm:pt-12">
      {/* Hero */}
      <section className="grid items-center gap-8 lg:grid-cols-[1.02fr_1fr] lg:gap-10">
        <div className="flex flex-col items-start gap-5">
          <span className="pixel-tag bg-butter">
            <span aria-hidden="true" className="inline-block h-2 w-2 bg-tomato" />
            {t['hero.kicker']}
          </span>

          <h1 className="font-pixel text-4xl leading-[1.3] sm:text-5xl lg:text-[3.4rem]">
            <span className="block">{t['hero.title1']}</span>
            <span className="mt-1 inline-block bg-pink px-2 pb-1 shadow-pixel">
              {t['hero.title2']}
            </span>
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-ink-soft sm:text-[17px]">
            {t['hero.desc']}
          </p>

          <div className="flex flex-wrap gap-3">
            <Link
              to={localizedPath(locale, 'blog')}
              className="pixel-btn pixel-btn-ink no-underline"
            >
              <span aria-hidden="true">▸</span>
              {t['hero.ctaRead']}
            </Link>
            <Link
              to={localizedPath(locale, 'lab')}
              className="pixel-btn pixel-btn-pink no-underline"
            >
              <span aria-hidden="true">◆</span>
              {t['hero.ctaLab']}
            </Link>
          </div>

          <dl className="mt-2 grid w-full max-w-md grid-cols-3 gap-2 sm:gap-3">
            <div className="border-2 border-ink bg-sky px-2 py-2 text-center shadow-pixel-sm">
              <dt className="sr-only">status</dt>
              <dd className="font-pixel text-xs leading-tight sm:text-sm">{t['hero.status1']}</dd>
            </div>
            <div className="border-2 border-ink bg-mint px-2 py-2 text-center shadow-pixel-sm">
              <dt className="sr-only">status</dt>
              <dd className="font-pixel text-xs leading-tight sm:text-sm">{t['hero.status2']}</dd>
            </div>
            <div className="border-2 border-ink bg-butter px-2 py-2 text-center shadow-pixel-sm">
              <dt className="sr-only">status</dt>
              <dd className="font-pixel text-xs leading-tight sm:text-sm">{t['hero.status3']}</dd>
            </div>
          </dl>
        </div>

        <div className="relative">
          <span
            aria-hidden="true"
            className="absolute -left-3 -top-3 hidden h-14 w-14 border-2 border-ink bg-pink sm:block"
          />
          <span
            aria-hidden="true"
            className="absolute -bottom-4 -right-3 hidden h-20 w-20 border-2 border-ink bg-sky sm:block"
          />
          <div className="relative">
            <PhotoCompare
              realSrc={realSrc}
              pixelSrc={pixelSrc}
              alt={t['hero.photoAlt']}
              labels={{
                real: locale === 'zh' ? '实拍' : 'PHOTO',
                pixel: locale === 'zh' ? '像素' : 'PIXEL',
              }}
              priority
              caption={`${t['hero.photoBadge']} · KEYPOINT ×2 + Ploopy Adept`}
            />
          </div>
        </div>
      </section>

      {/* Marquee */}
      <div className="mt-12 overflow-hidden border-y-2 border-ink bg-ink py-2 text-cream">
        <div className="marquee-track gap-8 font-latin-pixel text-[11px] tracking-widest">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 gap-8" aria-hidden={copy === 1}>
              {marqueeItems.map((item) => (
                <span key={item} className="flex items-center gap-8 whitespace-nowrap">
                  {item}
                  <span className="text-pink">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Latest posts */}
      <section className="mt-16" aria-labelledby="latest-posts">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="font-latin-pixel text-[11px] tracking-widest text-ink-muted">01 / BLOG</p>
            <h2 id="latest-posts" className="mt-1 font-pixel text-2xl sm:text-3xl">
              {t['sections.latest']}
            </h2>
          </div>
          <Link to={localizedPath(locale, 'blog')} className="pixel-btn pixel-btn-sm no-underline">
            {t['sections.latestMore']} →
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {latest.map((post) => (
            <PostCard key={post.slug} post={post} locale={locale} />
          ))}
        </div>
      </section>

      {/* Hardware lab */}
      <section className="mt-20" aria-labelledby="hardware-lab">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div className="max-w-2xl">
            <p className="font-latin-pixel text-[11px] tracking-widest text-ink-muted">02 / LAB</p>
            <h2 id="hardware-lab" className="mt-1 font-pixel text-2xl sm:text-3xl">
              {t['sections.lab']}
            </h2>
            <p className="mt-2 text-ink-soft">{t['sections.labDesc']}</p>
          </div>
          <Link to={localizedPath(locale, 'lab')} className="pixel-btn pixel-btn-sm no-underline">
            {t['sections.labMore']} →
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {devices.map((device, index) => (
            <Link
              key={device.slug}
              to={localizedPath(locale, `lab/${device.slug}`)}
              className="pixel-card group overflow-hidden no-underline"
            >
              <div
                className={`relative flex aspect-[16/10] items-center justify-center overflow-hidden border-b-2 border-ink ${
                  index === 0 ? 'bg-paper-deep' : 'bg-butter/50'
                }`}
              >
                <img
                  src={withBase(device.model.poster)}
                  alt={`${device.name} ${t['lab.posterAlt']}`}
                  loading="lazy"
                  decoding="async"
                  className="pixelated h-full w-full object-contain transition-transform duration-200 group-hover:scale-[1.03]"
                />
                <span className="absolute right-3 top-3 pixel-tag bg-cream">
                  {t['lab.modelNote']}
                </span>
              </div>
              <div className="flex flex-1 flex-col gap-3 p-5">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-pixel text-2xl text-ink">{device.name}</h3>
                  <span className="pixel-tag bg-sky">{device.kicker[locale]}</span>
                </div>
                <p className="text-[15px] leading-relaxed text-ink-soft">
                  {device.tagline[locale]}
                </p>
                <ul className="mt-1 flex flex-col gap-1.5 text-sm text-ink-soft">
                  {device.highlights.map((item) => (
                    <li key={item.zh} className="flex gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-[0.55em] inline-block h-2 w-2 shrink-0 bg-tomato"
                      />
                      <span>{item[locale]}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex items-center justify-between pt-3">
                  <div className="flex gap-1.5">
                    {device.palette.slice(0, 6).map((color) => (
                      <span
                        key={color}
                        className="h-4 w-4 border-2 border-ink"
                        style={{ backgroundColor: color }}
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <span className="font-pixel text-sm text-ink underline decoration-tomato decoration-2 underline-offset-4">
                    {t['lab.modelNote']} →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Real vs pixel + about */}
      <section
        className="mt-20 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]"
        aria-labelledby="about-desk"
      >
        <PhotoCompare
          realSrc={withBase('images/photos/desk-02-real.webp')}
          pixelSrc={withBase('images/photos/desk-02-pixel.webp')}
          alt="桌面实拍：马卡龙键帽、Adept 轨迹球和笔记本"
          labels={{
            real: locale === 'zh' ? '实拍' : 'PHOTO',
            pixel: locale === 'zh' ? '像素' : 'PIXEL',
          }}
          initial="real"
          caption={t['sections.realDesc']}
        />

        <div className="pixel-panel flex flex-col gap-4 p-5 sm:p-6">
          <p className="font-latin-pixel text-[11px] tracking-widest text-ink-muted">03 / ABOUT</p>
          <h2 id="about-desk" className="font-pixel text-2xl sm:text-3xl">
            {t['sections.about']}
          </h2>
          <p className="text-ink-soft">{t['sections.aboutBody']}</p>

          <div className="flex items-center gap-3 border-2 border-ink bg-paper px-3 py-3">
            <img
              src={withBase(SITE.author.avatar)}
              alt={SITE.author.name}
              width={56}
              height={56}
              loading="lazy"
              className="pixelated h-14 w-14 border-2 border-ink bg-paper-deep object-cover"
            />
            <div className="min-w-0">
              <div className="font-pixel text-base leading-tight">{SITE.author.name}</div>
              <div className="truncate font-latin-pixel text-[10px] text-ink-muted">
                {SITE.author.handle} · {SITE.author.location[locale]}
              </div>
            </div>
          </div>

          <p className="text-sm text-ink-soft">{SITE.author.bio[locale]}</p>

          <div className="mt-auto flex flex-wrap gap-3 pt-2">
            <Link
              to={localizedPath(locale, 'about')}
              className="pixel-btn pixel-btn-sm no-underline"
            >
              {t['sections.aboutMore']} →
            </Link>
            <a
              href={SITE.github}
              target="_blank"
              rel="noreferrer"
              className="pixel-btn pixel-btn-sm pixel-btn-ink no-underline"
            >
              GitHub ↗
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
