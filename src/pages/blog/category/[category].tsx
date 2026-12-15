import { BlogListPage } from '@/components/pages/blog-list-page';
import { CATEGORIES, type Category } from '@/i18n';

export default async function Page({ category }: { category: string }) {
  const valid = (CATEGORIES as readonly string[]).includes(category);
  return (
    <>
      <title>{`${category} · 博客 · pixel-desk`}</title>
      <BlogListPage locale="zh" category={valid ? (category as Category) : undefined} />
    </>
  );
}

export const getConfig = async () => {
  return {
    render: 'static',
    staticPaths: [...CATEGORIES],
  } as const;
};
