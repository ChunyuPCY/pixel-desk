import { BlogListPage } from '@/components/pages/blog-list-page';

export default async function Page() {
  return (
    <>
      <title>Blog · pixel-desk</title>
      <meta name="description" content="Keyboards, terminal tools and daily notes." />
      <BlogListPage locale="en" />
    </>
  );
}

export const getConfig = async () => {
  return {
    render: 'static',
  } as const;
};
