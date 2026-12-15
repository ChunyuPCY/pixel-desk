import { AboutPage } from '@/components/pages/about-page';

export default async function Page() {
  return (
    <>
      <title>About · pixel-desk</title>
      <meta name="description" content="About pixel-desk and its author ChunyuPCY." />
      <AboutPage locale="en" />
    </>
  );
}

export const getConfig = async () => {
  return {
    render: 'static',
  } as const;
};
