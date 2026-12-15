import { Link } from '@/components/app-link';
import { HardwareViewer } from '@/components/three/hardware-viewer';
import { devices, getDevice } from '@/data/hardware/adept';
import { getMessages, localizedPath, type Locale } from '@/i18n';

export async function LabDevicePage({
  locale,
  device: deviceSlug,
}: {
  locale: Locale;
  device: string;
}) {
  const t = getMessages(locale);
  const device = getDevice(deviceSlug);

  if (!device) {
    return (
      <div className="mx-auto w-full max-w-3xl px-4 py-20 text-center sm:px-6">
        <div className="pixel-panel p-8">
          <h1 className="font-pixel text-3xl">404</h1>
          <Link to={localizedPath(locale, 'lab')} className="pixel-btn mt-6 no-underline">
            ← {t['lab.back']}
          </Link>
        </div>
      </div>
    );
  }

  const other = devices.find((item) => item.slug !== device.slug);

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-4 pt-10 sm:px-6 sm:pt-14">
      <Link
        to={localizedPath(locale, 'lab')}
        className="font-pixel text-xs text-ink-muted no-underline hover:text-ink"
      >
        ← {t['lab.back']}
      </Link>

      <header className="mt-5 grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="pixel-tag bg-butter">DEVICE / {device.slug.toUpperCase()}</span>
            <span className="pixel-tag bg-sky">{device.kicker[locale]}</span>
          </div>
          <h1 className="mt-4 font-pixel text-4xl leading-tight sm:text-5xl">{device.name}</h1>
          <p className="mt-3 max-w-2xl text-lg text-ink-soft">{device.tagline[locale]}</p>
        </div>
        <div className="flex items-center justify-start gap-2 lg:justify-end">
          {device.palette.map((color) => (
            <span
              key={color}
              className="h-8 w-8 border-2 border-ink shadow-pixel-sm"
              style={{ backgroundColor: color }}
              aria-hidden="true"
            />
          ))}
        </div>
      </header>

      <div className="mt-6 grid max-w-4xl gap-4 text-[15px] leading-relaxed text-ink-soft sm:grid-cols-2">
        {device.intro.map((paragraph) => (
          <p key={paragraph.zh}>{paragraph[locale]}</p>
        ))}
      </div>

      <section className="mt-9" aria-label={t['lab.viewerTitle']}>
        <HardwareViewer device={device} locale={locale} />
      </section>

      <div className="mt-10 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <section className="pixel-panel-sm bg-cream p-5 sm:p-6">
          <p className="font-latin-pixel text-[11px] tracking-widest text-ink-muted">SPEC SHEET</p>
          <h2 className="mt-1 font-pixel text-2xl">{t['lab.specs']}</h2>
          <dl className="mt-4 grid gap-x-6 gap-y-3 sm:grid-cols-2">
            {device.specs.map((spec) => (
              <div key={spec.label.zh} className="border-b-2 border-dashed border-ink/30 pb-2.5">
                <dt className="font-pixel text-xs text-ink-muted">{spec.label[locale]}</dt>
                <dd className="mt-1 text-sm font-medium leading-snug">{spec.value[locale]}</dd>
              </div>
            ))}
          </dl>
        </section>

        <div className="flex flex-col gap-6">
          <section className="pixel-panel-sm bg-butter/50 p-5 sm:p-6">
            <h2 className="font-pixel text-xl">{t['lab.highlights']}</h2>
            <ul className="mt-3 flex flex-col gap-2.5 text-sm text-ink-soft">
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
          </section>

          <section className="pixel-panel-sm bg-cream p-5 sm:p-6">
            <h2 className="font-pixel text-xl">{t['lab.links']}</h2>
            <div className="mt-3 flex flex-col gap-2">
              {device.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="pixel-link text-sm"
                >
                  {link.label[locale]} ↗
                </a>
              ))}
            </div>
            <p className="mt-4 border-t-2 border-dashed border-ink/30 pt-3 text-xs leading-relaxed text-ink-muted">
              <span className="font-pixel text-ink">{t['lab.license']}: </span>
              {device.license[locale]}
            </p>
          </section>
        </div>
      </div>

      {other ? (
        <Link
          to={localizedPath(locale, `lab/${other.slug}`)}
          className="pixel-card mt-10 flex-row! items-center justify-between gap-4 p-5 no-underline"
        >
          <div>
            <p className="font-latin-pixel text-[10px] tracking-widest text-ink-muted">
              {t['lab.otherDevice']}
            </p>
            <p className="mt-1 font-pixel text-2xl text-ink">{other.name}</p>
            <p className="mt-1 text-sm text-ink-soft">{other.tagline[locale]}</p>
          </div>
          <span className="pixel-btn pixel-btn-pink shrink-0 no-underline">→</span>
        </Link>
      ) : null}
    </div>
  );
}
