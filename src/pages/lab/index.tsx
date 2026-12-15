import { LabIndexPage } from '@/components/pages/lab-index-page';

export default async function Page() {
  return (
    <>
      <title>硬件实验室 · pixel-desk</title>
      <meta
        name="description"
        content="KEYPOINT 键盘与 Ploopy Adept 轨迹球的 3D 爆炸图与分层预览。"
      />
      <LabIndexPage locale="zh" />
    </>
  );
}

export const getConfig = async () => {
  return {
    render: 'static',
  } as const;
};
