import type { ReactNode } from 'react';
import { SITE } from '@/config/site';
import { withBase } from '@/lib/paths';
import '../styles.css';

export default async function RootElement({ children }: { children: ReactNode }) {
  return (
    <html lang="zh-CN">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#efe9da" />
        <meta name="description" content={SITE.description.zh} />
        <meta name="generator" content="Waku" />
        <link rel="icon" type="image/png" href={withBase('images/favicon.png')} />
        <link
          rel="alternate"
          type="application/rss+xml"
          title="pixel-desk RSS"
          href={withBase('rss.xml')}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}

export const getConfig = async () => {
  return {
    render: 'static',
  } as const;
};
