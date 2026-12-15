import { describe, expect, it } from 'vite-plus/test';
import { localizedPath, switchLocalePath, getMessages } from '@/i18n';
import { formatDate, stripBase, withBase } from '@/lib/paths';

describe('i18n path helpers', () => {
  it('builds localized paths for zh (root) and en (/en)', () => {
    expect(localizedPath('zh', '')).toBe('/');
    expect(localizedPath('zh', 'blog')).toBe('/blog');
    expect(localizedPath('zh', '/lab/adept')).toBe('/lab/adept');
    expect(localizedPath('en', '')).toBe('/en');
    expect(localizedPath('en', 'blog')).toBe('/en/blog');
  });

  it('switches locale while keeping the nested route', () => {
    expect(switchLocalePath('/blog/terminal-toolbox', 'en')).toBe('/en/blog/terminal-toolbox');
    expect(switchLocalePath('/en/lab/adept', 'zh')).toBe('/lab/adept');
    expect(switchLocalePath('/pixel-desk/en/blog', 'zh')).toBe('/blog');
  });

  it('has matching key sets for zh and en dictionaries', () => {
    const zh = Object.keys(getMessages('zh')).sort();
    const en = Object.keys(getMessages('en')).sort();
    expect(en).toEqual(zh);
  });
});

describe('base path helpers', () => {
  it('prefixes public assets with /pixel-desk/', () => {
    expect(withBase('images/avatar.webp')).toBe('/pixel-desk/images/avatar.webp');
    expect(withBase('/images/avatar.webp')).toBe('/pixel-desk/images/avatar.webp');
    // idempotent for already-prefixed paths
    expect(withBase('/pixel-desk/images/avatar.webp')).toBe('/pixel-desk/images/avatar.webp');
    expect(withBase('https://example.com/a.png')).toBe('https://example.com/a.png');
  });

  it('strips the base path before route matching', () => {
    expect(stripBase('/pixel-desk/')).toBe('/');
    expect(stripBase('/pixel-desk/blog/')).toBe('/blog');
    expect(stripBase('/pixel-desk/en/lab/adept')).toBe('/en/lab/adept');
  });

  it('formats dates for zh and en', () => {
    expect(formatDate('2026-12-10', 'zh')).toContain('2026');
    expect(formatDate('2026-12-10', 'en')).toContain('2026');
    expect(formatDate('not-a-date', 'en')).toBe('not-a-date');
  });
});
