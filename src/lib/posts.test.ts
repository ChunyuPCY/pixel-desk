import { describe, expect, it } from 'vite-plus/test';
import { CATEGORIES } from '@/i18n';
import { findTranslation, getPost, getPosts, getPostsByCategory } from '@/lib/posts';

describe('MDX content loader', () => {
  it('loads published Chinese posts sorted by date desc', () => {
    const posts = getPosts('zh');
    expect(posts.length).toBeGreaterThanOrEqual(3);
    const dates = posts.map((post) => post.date);
    expect([...dates].sort().reverse()).toEqual(dates);
    for (const post of posts) {
      expect(CATEGORIES).toContain(post.category);
      expect(post.title.length).toBeGreaterThan(0);
      expect(post.readingMinutes).toBeGreaterThanOrEqual(1);
    }
  });

  it('covers all three categories', () => {
    for (const category of CATEGORIES) {
      expect(getPostsByCategory('zh', category).length).toBeGreaterThanOrEqual(1);
    }
  });

  it('computes heading ids for the table of contents', () => {
    const post = getPost('zh', 'adept-zmk-ble-mod');
    expect(post).toBeDefined();
    expect(post!.toc.map((item) => item.id)).toContain('为什么要改');
    expect(post!.toc.every((item) => item.level === 2 || item.level === 3)).toBe(true);
  });

  it('finds translations via translationKey', () => {
    const zhPost = getPost('zh', 'pixel-desk-intro');
    expect(zhPost).toBeDefined();
    const en = findTranslation('zh', zhPost!.translationKey, 'en');
    expect(en?.slug).toBe('pixel-desk-intro');
    expect(findTranslation('zh', 'adept-zmk-ble-mod', 'en')).toBeUndefined();
  });

  it('keeps English seed content available', () => {
    const enPosts = getPosts('en');
    expect(enPosts.length).toBeGreaterThanOrEqual(1);
    expect(enPosts[0]!.locale).toBe('en');
  });
});
