import { LabIndexPage } from '@/components/pages/lab-index-page';

export default async function Page() {
  return (
    <>
      <title>Hardware lab · pixel-desk</title>
      <meta
        name="description"
        content="3D exploded views of the KEYPOINT keyboard and Ploopy Adept trackball."
      />
      <LabIndexPage locale="en" />
    </>
  );
}

export const getConfig = async () => {
  return {
    render: 'static',
  } as const;
};
