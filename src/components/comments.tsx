'use client';

import { useEffect, useRef } from 'react';
import { useRouter } from 'waku';
import { SITE } from '@/config/site';
import { getMessages, type Locale } from '@/i18n';
import { absoluteUrl, stripBase } from '@/lib/paths';

export function Comments({ locale }: { locale: Locale }) {
  const t = getMessages(locale);
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);
  const path = stripBase(router.path || '/');
  const configured = Boolean(SITE.giscus.enabled && SITE.giscus.repoId && SITE.giscus.categoryId);

  useEffect(() => {
    const container = containerRef.current;
    if (!configured || !container) return;

    container.innerHTML = '';
    const script = document.createElement('script');
    script.src = 'https://giscus.app/client.js';
    script.async = true;
    script.crossOrigin = 'anonymous';
    script.setAttribute('data-repo', SITE.giscus.repo);
    script.setAttribute('data-repo-id', SITE.giscus.repoId);
    script.setAttribute('data-category', SITE.giscus.category);
    script.setAttribute('data-category-id', SITE.giscus.categoryId);
    script.setAttribute('data-mapping', SITE.giscus.mapping);
    script.setAttribute('data-strict', '1');
    script.setAttribute('data-reactions-enabled', '1');
    script.setAttribute('data-emit-metadata', '0');
    script.setAttribute('data-input-position', 'top');
    script.setAttribute('data-theme', absoluteUrl('giscus-pixel.css?v=1'));
    script.setAttribute('data-lang', locale === 'zh' ? 'zh-CN' : 'en');
    script.setAttribute('data-loading', 'lazy');
    container.appendChild(script);

    return () => {
      container.innerHTML = '';
    };
  }, [configured, locale, path]);

  return (
    <section id="comments" className="mt-14 scroll-mt-28">
      <div className="mb-4 flex items-center gap-3">
        <h2 className="font-pixel text-xl">{t['blog.comments']}</h2>
        <span aria-hidden="true" className="h-[3px] flex-1 bg-ink" />
      </div>
      <p className="mb-4 text-sm text-ink-muted">{t['blog.commentsIntro']}</p>

      {configured ? (
        <div className="pixel-panel-sm bg-cream p-3 sm:p-5">
          <div ref={containerRef} className="giscus" />
        </div>
      ) : (
        <div className="pixel-panel-sm bg-butter/60 p-4 sm:p-5">
          <div className="flex items-start gap-3">
            <span
              aria-hidden="true"
              className="mt-1 inline-block h-4 w-4 shrink-0 bg-tomato shadow-pixel-sm"
            />
            <div>
              <p className="font-pixel text-sm">{t['blog.commentsPending']}</p>
              <p className="mt-2 text-sm text-ink-soft">
                <a
                  href={`${SITE.github}/pixel-desk/discussions`}
                  target="_blank"
                  rel="noreferrer"
                  className="pixel-link"
                >
                  GitHub Discussions ↗
                </a>
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
