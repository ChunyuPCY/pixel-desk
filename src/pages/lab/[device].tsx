import { LabDevicePage } from '@/components/pages/lab-device-page';
import { devices } from '@/data/hardware/adept';

export default async function Page({ device }: { device: string }) {
  return (
    <>
      <title>{`${device} · 硬件实验室 · pixel-desk`}</title>
      <LabDevicePage locale="zh" device={device} />
    </>
  );
}

export const getConfig = async () => {
  return {
    render: 'static',
    staticPaths: devices.map((device) => device.slug),
  } as const;
};
