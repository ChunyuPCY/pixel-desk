import { HomePage } from '@/components/pages/home-page';
import { SITE } from '@/config/site';

export default async function Page() {
  return (
    <>
      <title>{`${SITE.title} · keyboards, terminal & pixel daily notes`}</title>
      <meta name="description" content={SITE.description.en} />
      <HomePage locale="en" />
    </>
  );
}

export const getConfig = async () => {
  return {
    render: 'static',
  } as const;
};
