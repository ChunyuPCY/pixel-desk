import { BlogListPage } from '@/components/pages/blog-list-page';

export default async function Page() {
  return (
    <>
      <title>博客 · pixel-desk</title>
      <meta name="description" content="键盘、终端工具和个人日常。" />
      <BlogListPage locale="zh" />
    </>
  );
}

export const getConfig = async () => {
  return {
    render: 'static',
  } as const;
};
