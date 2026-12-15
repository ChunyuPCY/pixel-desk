export const SITE = {
  name: 'pixel-desk',
  title: 'pixel-desk',
  description: {
    zh: 'ChunyuPCY 的个人博客：键盘、终端工具与像素风日常。',
    en: 'ChunyuPCY’s personal blog about keyboards, terminal tools and pixel-flavored daily life.',
  },
  /** GitHub Pages project site base path. Keep in sync with waku.config.ts. */
  basePath: '/pixel-desk/',
  /** Origin without base path. */
  origin: 'https://chunyupcy.github.io',
  github: 'https://github.com/ChunyuPCY',
  repo: 'ChunyuPCY/pixel-desk',
  author: {
    name: 'ChunyuPCY',
    handle: '@ChunyuPCY',
    location: { zh: '苏州', en: 'Suzhou' },
    bio: {
      zh: '在苏州写代码，喜欢折腾键盘、终端工具和像素风小玩意。',
      en: 'Writing code in Suzhou. Into keyboards, terminal tools and pixel-flavored toys.',
    },
    avatar: 'images/avatar.webp',
  },
  /**
   * giscus comments (GitHub Discussions).
   * IDs are already bound to ChunyuPCY/pixel-desk (Announcements category).
   * Flip `enabled` to true AFTER installing the giscus GitHub App on the repo:
   * https://github.com/apps/giscus
   * While disabled, the comment section shows a friendly placeholder.
   */
  giscus: {
    enabled: false,
    repo: 'ChunyuPCY/pixel-desk',
    repoId: 'R_kgDOWT9y1w',
    category: 'Announcements',
    categoryId: 'DIC_kwDOWT9y184DNgUJ',
    mapping: 'pathname',
  },
  nav: [
    { key: 'home', path: '' },
    { key: 'blog', path: 'blog' },
    { key: 'lab', path: 'lab' },
    { key: 'about', path: 'about' },
  ],
} as const;

export type SiteConfig = typeof SITE;
