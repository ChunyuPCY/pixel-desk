import { AboutPage } from '@/components/pages/about-page';

export default async function Page() {
  return (
    <>
      <title>关于 · pixel-desk</title>
      <meta name="description" content="关于 pixel-desk 和它的作者 ChunyuPCY。" />
      <AboutPage locale="zh" />
    </>
  );
}

export const getConfig = async () => {
  return {
    render: 'static',
  } as const;
};
