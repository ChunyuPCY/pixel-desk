'use client';

import { useEffect } from 'react';
import { useRouter } from 'waku';
import { Link } from '@/components/app-link';
import { SITE } from '@/config/site';
import { getMessages, localizedPath, switchLocalePath, type Locale } from '@/i18n';
import { stripBase } from '@/lib/paths';

function detectLocale(pathname: string): Locale {
  return pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'zh';
}

function languageTargetPath(pathname: string, target: Locale): string {
  // A Chinese post may not have an English translation; land on the English blog index.
  if (target === 'en' && /^\/blog\/(?!category$)[^/]+$/.test(pathname)) {
    return '/en/blog';
  }
  const withoutEn = pathname.replace(/^\/en(?=\/|$)/, '') || '/';
  return switchLocalePath(withoutEn, target);
}

export function SiteHeader() {
  const router = useRouter();
  const pathname = stripBase(router.path || '/');
  const locale = detectLocale(pathname);
  const t = getMessages(locale);
  useEffect(() => {
    document.documentElement.lang = locale === 'zh' ? 'zh-CN' : 'en';
  }, [locale]);
  const targetLocale: Locale = locale === 'zh' ? 'en' : 'zh';
  const switchHref = languageTargetPath(pathname, targetLocale);

  const isActive = (itemKey: string, path: string) => {
    const href = localizedPath(locale, path);
    if (itemKey === 'home') return pathname === href;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-50 border-b-2 border-ink bg-paper/95 backdrop-blur-[2px]">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-3 sm:px-6">
        <Link
          to={localizedPath(locale, '')}
          className="group flex items-center gap-2.5 no-underline"
          aria-label={SITE.name}
        >
          <span
            aria-hidden="true"
            className="grid grid-cols-2 gap-[2px] border-2 border-ink bg-ink p-[2px] shadow-pixel-sm"
          >
            <span className="h-2.5 w-2.5 bg-pink" />
            <span className="h-2.5 w-2.5 bg-sky" />
            <span className="h-2.5 w-2.5 bg-butter" />
            <span className="h-2.5 w-2.5 bg-mint" />
          </span>
          <span className="latin-pixel text-[15px] font-bold tracking-wide text-ink">
            pixel-desk
            <span className="animate-blink text-tomato">_</span>
          </span>
        </Link>

        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          <nav aria-label="Primary" className="flex flex-wrap items-center gap-1 sm:gap-2">
            {SITE.nav.map((item) => {
              const href = localizedPath(locale, item.path);
              const active = isActive(item.key, item.path);
              return (
                <Link
                  key={item.key}
                  to={href}
                  aria-current={active ? 'page' : undefined}
                  className={`border-2 px-2.5 py-1 font-pixel text-sm leading-tight no-underline transition-colors sm:px-3 ${
                    active
                      ? 'border-ink bg-ink text-cream'
                      : 'border-transparent text-ink hover:border-ink hover:bg-cream'
                  }`}
                >
                  {t[`nav.${item.key}` as 'nav.home']}
                </Link>
              );
            })}
          </nav>

          <span aria-hidden="true" className="hidden h-5 w-[2px] bg-ink/30 sm:block" />

          <a
            href={SITE.github}
            target="_blank"
            rel="noreferrer"
            className="hidden items-center border-2 border-ink bg-cream px-2 py-1 font-latin-pixel text-[11px] leading-tight text-ink no-underline shadow-pixel-sm hover:bg-butter sm:inline-flex"
            aria-label="GitHub"
          >
            GH
          </a>

          <Link
            to={switchHref}
            className="inline-flex items-center gap-1 border-2 border-ink bg-sky px-2 py-1 font-pixel text-xs leading-tight text-ink no-underline shadow-pixel-sm hover:bg-sky-deep"
            aria-label={t['lang.switchAria']}
          >
            <span aria-hidden="true">文/A</span>
            <span>{t['lang.switch']}</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
