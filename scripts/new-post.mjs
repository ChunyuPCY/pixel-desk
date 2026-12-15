#!/usr/bin/env node
/**
 * Scaffold an MDX post.
 *   pnpm new:post --slug my-post --category terminal --locale zh
 */
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

function arg(name, fallback) {
  const index = process.argv.indexOf(`--${name}`);
  if (index >= 0 && process.argv[index + 1]) return process.argv[index + 1];
  return fallback;
}

const slug = arg('slug', '');
const locale = arg('locale', 'zh');
const category = arg('category', 'daily');
const categories = ['keyboard', 'terminal', 'daily'];
const locales = ['zh', 'en'];

if (!slug || !/^[a-z0-9-]+$/.test(slug)) {
  console.error('Usage: pnpm new:post --slug my-post --category terminal --locale zh');
  console.error('--slug must be kebab-case (a-z, 0-9, -).');
  process.exit(1);
}
if (!categories.includes(category)) {
  console.error(`--category must be one of: ${categories.join(', ')}`);
  process.exit(1);
}
if (!locales.includes(locale)) {
  console.error(`--locale must be one of: ${locales.join(', ')}`);
  process.exit(1);
}

const dir = join(process.cwd(), 'private', 'content', 'posts', locale);
mkdirSync(dir, { recursive: true });
const file = join(dir, `${slug}.mdx`);
if (existsSync(file)) {
  console.error(`Post already exists: ${file}`);
  process.exit(1);
}

const today = new Date().toISOString().slice(0, 10);
const title = arg('title', slug);
const summary = arg('summary', locale === 'zh' ? '一句话摘要。' : 'One-line summary.');

const frontmatter = `---
title: '${title.replace(/'/g, "''")}'
date: '${today}'
category: ${category}
tags: []
summary: '${summary.replace(/'/g, "''")}'
translationKey: ${slug}
featured: false
draft: true
---

${locale === 'zh' ? '在这里开始写正文。' : 'Start writing here.'}
`;

writeFileSync(file, frontmatter, 'utf8');
console.log(`Created ${file}`);
console.log('draft: true keeps it out of the site until you are ready to publish.');
