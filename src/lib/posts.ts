import fs from 'node:fs';
import path from 'node:path';
import type { ComponentType } from 'react';
import * as runtime from 'react/jsx-runtime';
import { evaluate } from '@mdx-js/mdx';
import matter from 'gray-matter';
import GithubSlugger from 'github-slugger';
import rehypePrettyCode from 'rehype-pretty-code';
import rehypeSlug from 'rehype-slug';
import remarkGfm from 'remark-gfm';
import { z } from 'zod';
import { CATEGORIES, type Category, type Locale } from '@/i18n';

const CONTENT_DIR = path.join(process.cwd(), 'private', 'content', 'posts');

const frontmatterSchema = z.object({
  title: z.string().min(1),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  category: z.enum(CATEGORIES),
  tags: z.array(z.string()).default([]),
  summary: z.string().min(1),
  cover: z.string().optional(),
  coverAlt: z.string().optional(),
  translationKey: z.string().min(1),
  featured: z.boolean().default(false),
  draft: z.boolean().default(false),
});

export interface TocItem {
  id: string;
  text: string;
  level: 2 | 3;
}

export interface PostMeta {
  slug: string;
  locale: Locale;
  title: string;
  date: string;
  category: Category;
  tags: string[];
  summary: string;
  cover?: string;
  coverAlt?: string;
  translationKey: string;
  featured: boolean;
  draft: boolean;
  readingMinutes: number;
  toc: TocItem[];
}

export interface Post extends PostMeta {
  body: string;
}

function stripMarkdown(input: string): string {
  return input
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[*_~]/g, '')
    .trim();
}

function extractToc(body: string): TocItem[] {
  const slugger = new GithubSlugger();
  const items: TocItem[] = [];
  let inFence = false;
  for (const line of body.split('\n')) {
    if (/^\s*(```|~~~)/.test(line)) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;
    const match = /^(#{2,3})\s+(.+?)\s*#*\s*$/.exec(line);
    if (!match) continue;
    const level = match[1]!.length as 2 | 3;
    const text = stripMarkdown(match[2]!);
    items.push({ id: slugger.slug(text), text, level });
  }
  return items;
}

function estimateReadingMinutes(body: string): number {
  const plain = body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`[^`]*`/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[[^\]]*\]\([^)]*\)/g, ' ');
  const cjk = (plain.match(/[\u3400-\u9fff]/g) ?? []).length;
  const words = plain
    .replace(/[\u3400-\u9fff]/g, ' ')
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(cjk / 400 + words / 220));
}

function parsePostFile(filePath: string, locale: Locale): Post {
  const raw = fs.readFileSync(filePath, 'utf8');
  const { data, content } = matter(raw);
  const parsed = frontmatterSchema.safeParse(data);
  if (!parsed.success) {
    throw new Error(
      `Invalid frontmatter in ${path.relative(process.cwd(), filePath)}: ${parsed.error.message}`,
    );
  }
  const fm = parsed.data;
  const slug = path.basename(filePath, path.extname(filePath));
  return {
    slug,
    locale,
    title: fm.title,
    date: fm.date,
    category: fm.category,
    tags: fm.tags,
    summary: fm.summary,
    ...(fm.cover ? { cover: fm.cover } : {}),
    ...(fm.coverAlt ? { coverAlt: fm.coverAlt } : {}),
    translationKey: fm.translationKey,
    featured: fm.featured,
    draft: fm.draft,
    readingMinutes: estimateReadingMinutes(content),
    toc: extractToc(content),
    body: content,
  };
}

export function getPosts(locale: Locale, options?: { includeDrafts?: boolean }): Post[] {
  const dir = path.join(CONTENT_DIR, locale);
  if (!fs.existsSync(dir)) return [];
  const posts = fs
    .readdirSync(dir)
    .filter((file) => /\.mdx?$/.test(file))
    .map((file) => parsePostFile(path.join(dir, file), locale))
    .filter((post) => options?.includeDrafts || !post.draft)
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.title.localeCompare(b.title)));
  return posts;
}

export function getPost(locale: Locale, slug: string): Post | undefined {
  return getPosts(locale).find((post) => post.slug === slug);
}

export function getPostsByCategory(locale: Locale, category: Category): Post[] {
  return getPosts(locale).filter((post) => post.category === category);
}

export function toMeta(post: Post): PostMeta {
  const { body: _body, ...meta } = post;
  return meta;
}

export type MdxContent = ComponentType<Record<string, unknown>>;

export async function renderMdx(post: Post): Promise<MdxContent> {
  const { default: Content } = await evaluate(post.body, {
    ...(runtime as unknown as Parameters<typeof evaluate>[1]),
    remarkPlugins: [remarkGfm],
    rehypePlugins: [
      rehypeSlug,
      [
        rehypePrettyCode,
        {
          theme: 'github-dark-default',
          keepBackground: false,
          defaultLang: 'text',
        },
      ],
    ],
  });
  return Content as unknown as MdxContent;
}

/** Find the translated sibling of a post via translationKey. */
export function findTranslation(
  fromLocale: Locale,
  translationKey: string,
  toLocale: Locale,
): Post | undefined {
  if (fromLocale === toLocale) return undefined;
  return getPosts(toLocale).find((post) => post.translationKey === translationKey);
}
