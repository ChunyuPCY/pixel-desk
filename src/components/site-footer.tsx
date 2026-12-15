'use client';

import { useRouter } from 'waku';
import { SITE } from '@/config/site';
import { getMessages, type Locale } from '@/i18n';
import { stripBase, withBase } from '@/lib/paths';

export function SiteFooter() {
  const router = useRouter();
  const pathname = stripBase(router.path || '/');
  const locale: Locale = pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'zh';
  const t = getMessages(locale);
  const year = new Date().getFullYear();

  return (
    <footer className="mt-16 border-t-2 border-ink bg-ink text-cream">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 sm:px-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-md">
          <div className="latin-pixel text-lg font-bold tracking-wide text-cream">
            pixel-desk<span className="text-pink">_</span>
          </div>
          <p className="mt-2 font-pixel text-xs leading-relaxed text-cream/70">
            {t['footer.pixel']}
          </p>
          <p className="mt-1 text-sm text-cream/70">{t['site.tagline']}</p>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-pixel text-xs text-cream/80">
          <a
            href={SITE.github}
            target="_blank"
            rel="noreferrer"
            className="text-cream/80 underline decoration-pink decoration-2 underline-offset-4 hover:text-cream"
          >
            GitHub
          </a>
          <a
            href={withBase('rss.xml')}
            className="text-cream/80 underline decoration-sky decoration-2 underline-offset-4 hover:text-cream"
          >
            {t['footer.rss']}
          </a>
          <a
            href={`${SITE.github}/pixel-desk`}
            target="_blank"
            rel="noreferrer"
            className="text-cream/80 underline decoration-mint decoration-2 underline-offset-4 hover:text-cream"
          >
            {t['footer.source']}
          </a>
        </div>
      </div>

      <div className="border-t border-cream/20">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-4 text-xs text-cream/55 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <span className="font-pixel">
            © {year} {SITE.author.name} · {t['footer.rights']}
          </span>
          <span>{t['footer.built']}</span>
        </div>
      </div>
    </footer>
  );
}
