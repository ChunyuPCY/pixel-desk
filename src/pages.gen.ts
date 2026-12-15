// deno-fmt-ignore-file
// biome-ignore-all format: generated types do not need formatting
// prettier-ignore
import type { PathsForPages, GetConfigResponse, SearchCodecsForPages } from 'waku/router';

// prettier-ignore
import type { getConfig as File_About_getConfig } from './pages/about';
// prettier-ignore
import type { getConfig as File_BlogSlug_getConfig } from './pages/blog/[slug]';
// prettier-ignore
import type { getConfig as File_BlogCategoryCategory_getConfig } from './pages/blog/category/[category]';
// prettier-ignore
import type { getConfig as File_BlogIndex_getConfig } from './pages/blog/index';
// prettier-ignore
import type { getConfig as File_EnAbout_getConfig } from './pages/en/about';
// prettier-ignore
import type { getConfig as File_EnBlogSlug_getConfig } from './pages/en/blog/[slug]';
// prettier-ignore
import type { getConfig as File_EnBlogCategoryCategory_getConfig } from './pages/en/blog/category/[category]';
// prettier-ignore
import type { getConfig as File_EnBlogIndex_getConfig } from './pages/en/blog/index';
// prettier-ignore
import type { getConfig as File_EnIndex_getConfig } from './pages/en/index';
// prettier-ignore
import type { getConfig as File_EnLabDevice_getConfig } from './pages/en/lab/[device]';
// prettier-ignore
import type { getConfig as File_EnLabIndex_getConfig } from './pages/en/lab/index';
// prettier-ignore
import type { getConfig as File_Index_getConfig } from './pages/index';
// prettier-ignore
import type { getConfig as File_LabDevice_getConfig } from './pages/lab/[device]';
// prettier-ignore
import type { getConfig as File_LabIndex_getConfig } from './pages/lab/index';
// prettier-ignore
import type { getConfig as File_Layout_getConfig } from './pages/_layout';

// prettier-ignore
type Page =
| ({ path: '/about' } & GetConfigResponse<typeof File_About_getConfig>)
| ({ path: '/blog/[slug]' } & GetConfigResponse<typeof File_BlogSlug_getConfig>)
| ({ path: '/blog/category/[category]' } & GetConfigResponse<typeof File_BlogCategoryCategory_getConfig>)
| ({ path: '/blog' } & GetConfigResponse<typeof File_BlogIndex_getConfig>)
| ({ path: '/en/about' } & GetConfigResponse<typeof File_EnAbout_getConfig>)
| ({ path: '/en/blog/[slug]' } & GetConfigResponse<typeof File_EnBlogSlug_getConfig>)
| ({ path: '/en/blog/category/[category]' } & GetConfigResponse<typeof File_EnBlogCategoryCategory_getConfig>)
| ({ path: '/en/blog' } & GetConfigResponse<typeof File_EnBlogIndex_getConfig>)
| ({ path: '/en' } & GetConfigResponse<typeof File_EnIndex_getConfig>)
| ({ path: '/en/lab/[device]' } & GetConfigResponse<typeof File_EnLabDevice_getConfig>)
| ({ path: '/en/lab' } & GetConfigResponse<typeof File_EnLabIndex_getConfig>)
| ({ path: '/' } & GetConfigResponse<typeof File_Index_getConfig>)
| ({ path: '/lab/[device]' } & GetConfigResponse<typeof File_LabDevice_getConfig>)
| ({ path: '/lab' } & GetConfigResponse<typeof File_LabIndex_getConfig>);

// prettier-ignore
type Layout =
| ({ path: '/' } & Awaited<ReturnType<typeof File_Layout_getConfig>>);

// prettier-ignore
declare module 'waku/router' {
  interface RouteConfig {
    paths: PathsForPages<Page>;
  }
  interface CreatePagesConfig {
    pages: Page;
    layouts: Layout;
  }
  interface SearchCodecsConfig extends SearchCodecsForPages<Page> {}
}
