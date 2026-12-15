import { LabDevicePage } from '@/components/pages/lab-device-page';
import { devices } from '@/data/hardware/adept';

export default async function Page({ device }: { device: string }) {
  return (
    <>
      <title>{`${device} · Hardware lab · pixel-desk`}</title>
      <LabDevicePage locale="en" device={device} />
    </>
  );
}

export const getConfig = async () => {
  return {
    render: 'static',
    staticPaths: devices.map((device) => device.slug),
  } as const;
};
