import { HomePage } from '@/components/pages/home-page';
import { SITE } from '@/config/site';

export default async function Page() {
  return (
    <>
      <title>{`${SITE.title} · 键盘、终端与像素日常`}</title>
      <meta name="description" content={SITE.description.zh} />
      <HomePage locale="zh" />
    </>
  );
}

export const getConfig = async () => {
  return {
    render: 'static',
  } as const;
};
