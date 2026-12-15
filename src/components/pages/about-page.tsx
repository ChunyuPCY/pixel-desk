import { SITE } from '@/config/site';
import { getMessages, type Locale } from '@/i18n';
import { withBase } from '@/lib/paths';

export async function AboutPage({ locale }: { locale: Locale }) {
  const t = getMessages(locale);

  return (
    <div className="mx-auto w-full max-w-5xl px-4 pb-4 pt-10 sm:px-6 sm:pt-14">
      <header>
        <p className="font-latin-pixel text-[11px] tracking-widest text-ink-muted">
          {t['about.kicker']}
        </p>
        <h1 className="mt-2 font-pixel text-4xl sm:text-5xl">{t['about.title']}</h1>
      </header>

      <div className="mt-8 grid gap-8 lg:grid-cols-[300px_minmax(0,1fr)]">
        <aside className="flex flex-col gap-4">
          <div className="pixel-panel overflow-hidden">
            <div className="border-b-2 border-ink bg-pink px-3 py-2 font-latin-pixel text-[10px] tracking-widest">
              PROFILE.CARD
            </div>
            <div className="flex flex-col items-center gap-3 p-5 text-center">
              <img
                src={withBase(SITE.author.avatar)}
                alt={SITE.author.name}
                width={128}
                height={128}
                className="pixelated h-28 w-28 border-2 border-ink bg-paper-deep object-cover shadow-pixel"
              />
              <div>
                <div className="font-pixel text-xl">{SITE.author.name}</div>
                <div className="font-latin-pixel text-[11px] text-ink-muted">
                  {SITE.author.handle}
                </div>
              </div>
              <span className="pixel-tag bg-butter">
                {locale === 'zh'
                  ? `坐标 · ${SITE.author.location.zh}`
                  : `Based in ${SITE.author.location.en}`}
              </span>
              <p className="text-sm text-ink-soft">{SITE.author.bio[locale]}</p>
            </div>
          </div>

          <div className="pixel-panel-sm bg-cream p-4 text-xs leading-relaxed text-ink-muted">
            {t['about.placeholderNote']}
          </div>
        </aside>

        <div className="flex min-w-0 flex-col gap-6">
          <section className="pixel-panel-sm bg-cream p-5 sm:p-6">
            <p className="text-lg font-medium">{t['about.intro']}</p>
            <p className="mt-4 text-ink-soft">{t['about.p1']}</p>
            <p className="mt-3 text-ink-soft">{t['about.p2']}</p>
            <p className="mt-3 text-ink-soft">{t['about.p3']}</p>
          </section>

          <div className="grid gap-6 sm:grid-cols-2">
            <section className="pixel-panel-sm bg-sky/50 p-5">
              <h2 className="font-pixel text-lg">{t['about.gearTitle']}</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{t['about.gear']}</p>
              <div className="mt-4 flex gap-1.5">
                {['#25262a', '#efe9da', '#f2b5c0', '#a9d3df', '#b8e2cf', '#e8cf9f', '#e4554d'].map(
                  (color) => (
                    <span
                      key={color}
                      className="h-5 w-5 border-2 border-ink"
                      style={{ backgroundColor: color }}
                      aria-hidden="true"
                    />
                  ),
                )}
              </div>
            </section>

            <section className="pixel-panel-sm bg-mint/50 p-5">
              <h2 className="font-pixel text-lg">{t['about.linksTitle']}</h2>
              <ul className="mt-2 flex flex-col gap-2 text-sm">
                <li>
                  <a href={SITE.github} target="_blank" rel="noreferrer" className="pixel-link">
                    GitHub · {SITE.author.handle} ↗
                  </a>
                </li>
                <li>
                  <a
                    href="https://github.com/ChunyuPCY/zmk-config-KEYPOINT"
                    target="_blank"
                    rel="noreferrer"
                    className="pixel-link"
                  >
                    zmk-config-KEYPOINT ↗
                  </a>
                </li>
                <li>
                  <a
                    href="https://github.com/ChunyuPCY/zmk-config-adept"
                    target="_blank"
                    rel="noreferrer"
                    className="pixel-link"
                  >
                    zmk-config-adept ↗
                  </a>
                </li>
              </ul>
            </section>
          </div>

          <figure className="m-0">
            <img
              src={withBase('images/photos/desk-02-pixel.webp')}
              alt={t['hero.photoAlt']}
              width={1536}
              height={864}
              loading="lazy"
              decoding="async"
              className="pixelated w-full border-2 border-ink shadow-pixel"
            />
            <figcaption className="mt-2 font-pixel text-xs text-ink-muted">
              {t['hero.photoBadge']} · KEYPOINT ×2 + Ploopy Adept
            </figcaption>
          </figure>
        </div>
      </div>
    </div>
  );
}
