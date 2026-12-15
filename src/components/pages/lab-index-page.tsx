import { Link } from '@/components/app-link';
import { devices } from '@/data/hardware/adept';
import { getMessages, localizedPath, type Locale } from '@/i18n';
import { withBase } from '@/lib/paths';

export async function LabIndexPage({ locale }: { locale: Locale }) {
  const t = getMessages(locale);

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-4 pt-10 sm:px-6 sm:pt-14">
      <header className="max-w-2xl">
        <p className="font-latin-pixel text-[11px] tracking-widest text-ink-muted">LAB / INDEX</p>
        <h1 className="mt-2 font-pixel text-4xl sm:text-5xl">{t['lab.title']}</h1>
        <p className="mt-3 text-lg text-ink-soft">{t['lab.desc']}</p>
      </header>

      <div className="mt-9 grid gap-8 lg:grid-cols-2">
        {devices.map((device, index) => (
          <article key={device.slug} className="pixel-panel overflow-hidden">
            <Link
              to={localizedPath(locale, `lab/${device.slug}`)}
              className="block border-b-2 border-ink no-underline"
              aria-label={device.name}
            >
              <div
                className={`relative aspect-[16/10] overflow-hidden ${
                  index === 0 ? 'bg-paper-deep' : 'bg-butter/50'
                }`}
              >
                <img
                  src={withBase(device.model.poster)}
                  alt={`${device.name} ${t['lab.posterAlt']}`}
                  loading={index === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                  className="pixelated h-full w-full object-contain transition-transform duration-200 hover:scale-[1.03]"
                />
                <span className="absolute left-3 top-3 pixel-tag bg-cream">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="absolute right-3 top-3 pixel-tag bg-sky">
                  {device.kicker[locale]}
                </span>
              </div>
            </Link>

            <div className="flex flex-col gap-4 p-5 sm:p-6">
              <div>
                <h2 className="font-pixel text-3xl">{device.name}</h2>
                <p className="mt-2 text-ink-soft">{device.tagline[locale]}</p>
              </div>

              <dl className="grid grid-cols-2 gap-2">
                {device.specs.slice(0, 4).map((spec) => (
                  <div key={spec.label.zh} className="border-2 border-ink bg-paper-soft p-2.5">
                    <dt className="font-pixel text-[11px] text-ink-muted">{spec.label[locale]}</dt>
                    <dd className="mt-1 font-pixel text-xs leading-snug">{spec.value[locale]}</dd>
                  </div>
                ))}
              </dl>

              <div className="flex items-center justify-between gap-3 pt-1">
                <div className="flex gap-1.5">
                  {device.palette.slice(0, 6).map((color) => (
                    <span
                      key={color}
                      className="h-5 w-5 border-2 border-ink"
                      style={{ backgroundColor: color }}
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <Link
                  to={localizedPath(locale, `lab/${device.slug}`)}
                  className="pixel-btn pixel-btn-sm pixel-btn-ink no-underline"
                >
                  {t['lab.viewerTitle']} →
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>

      <p className="mt-8 border-2 border-dashed border-ink bg-cream p-4 font-pixel text-xs leading-relaxed text-ink-muted">
        {locale === 'zh'
          ? '说明：3D 模型是依据开源硬件资料与实拍重新制作的像素化低模示意，用于展示装配关系与设计细节，不是可直接打印的工程文件。真实可打印的 CAD 请前往各设备的开源仓库。'
          : 'Note: these pixel-styled low-poly models are fan-made visual approximations built from open hardware docs and my photos. They illustrate assembly and design details, not printable engineering files. For real CAD, visit each project’s open hardware repository.'}
      </p>
    </div>
  );
}
