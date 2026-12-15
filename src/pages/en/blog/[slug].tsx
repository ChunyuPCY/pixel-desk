import { BlogPostPage } from '@/components/pages/blog-post-page';
import { getPosts } from '@/lib/posts';

export default async function Page({ slug }: { slug: string }) {
  return (
    <>
      <title>{`${slug} · pixel-desk`}</title>
      <BlogPostPage locale="en" slug={slug} />
    </>
  );
}

export const getConfig = async () => {
  const posts = getPosts('en');
  return {
    render: 'static',
    staticPaths: posts.map((post) => post.slug),
  } as const;
};
