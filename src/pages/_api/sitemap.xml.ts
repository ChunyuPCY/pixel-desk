import { buildSitemap } from '@/lib/feed';

export const GET = async () => {
  return new Response(buildSitemap(), {
    headers: {
      'content-type': 'application/xml; charset=utf-8',
    },
  });
};

export const getConfig = async () => {
  return {
    render: 'static',
  } as const;
};
