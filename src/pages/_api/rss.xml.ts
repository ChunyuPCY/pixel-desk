import { buildRss } from '@/lib/feed';

export const GET = async () => {
  return new Response(buildRss('zh'), {
    headers: {
      'content-type': 'application/rss+xml; charset=utf-8',
    },
  });
};

export const getConfig = async () => {
  return {
    render: 'static',
  } as const;
};
