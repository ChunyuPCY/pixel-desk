# 部署指南（GitHub Pages）

## 当前配置

- 仓库：`ChunyuPCY/pixel-desk`（public）
- 站点地址：https://chunyupcy.github.io/pixel-desk/
- 发布方式：GitHub Actions（`.github/workflows/deploy-pages.yml`）
  - Node 24 + pnpm 10
  - `pnpm install --frozen-lockfile` → `tsc --noEmit` → `vp check` → `vp test run` → `pnpm build`
  - 上传 `dist/public` 为 Pages artifact，由 `actions/deploy-pages` 发布
- 仓库 Settings → Pages → Build and deployment → Source 必须为 **GitHub Actions**

每次 push 到 `main` 或手动 dispatch 都会触发重建部署。首次部署或改 Actions 文件需要 worktree 有 `workflow` 权限（SSH 推送不受 token scope 限制）。

## 纯静态约束

- 所有页面 `render: 'static'`，动态段用 `staticPaths`
- 不引入动态 SSR、Server Actions 或运行时 middleware
- 构建产物 `dist/public` 必须整体发布（HTML、`assets/`、`RSC/`、public 静态文件、`rss.xml`、`sitemap.xml`）
- `public/.nojekyll` 防止 GitHub Pages 忽略带下划线的文件
- `public/404.html` 为自定义像素风 404（由 GitHub Pages 自动用于未知路径）

## basePath

项目站点挂在 `/pixel-desk/` 子路径：

- `waku.config.ts`：`basePath = process.env.WAKU_BASE_PATH || '/pixel-desk/'`
- `src/config/site.ts`：`SITE.basePath = '/pixel-desk/'`
- 资源 URL 统一通过 `withBase()`（`src/lib/paths.ts`）

绑自定义域名时：两处改为 `/`，`SITE.origin` 改为域名，`public/robots.txt` 的 Sitemap 行、`public/404.html` 的返回链接同步修改，并在仓库 Settings → Pages 配置 Custom domain（可加 `public/CNAME`）。

本地模拟 Pages 预览：

```bash
pnpm build
node scripts/serve-pages.mjs       # http://localhost:4173/pixel-desk/
```

## 评论（giscus）

1. 仓库公开，并开启 Discussions（已开启；Settings → Features → Discussions）
2. 在 https://github.com/apps/giscus 安装 giscus App 到 `ChunyuPCY/pixel-desk`（需要仓库 owner 在网页上点安装，API 无法代做）
3. 新建/选用一个讨论分类（推荐 Announcements 类型，只有维护者/giscus 能创建新讨论；当前配置用 `Announcements`）
4. 在 https://giscus.app 填入仓库，拿到 `repoId` 与 `categoryId`（或用 GitHub GraphQL 查询）
5. 把它们填入 `src/config/site.ts` 的 `SITE.giscus`（`repoId`、`category`、`categoryId`），提交推送即可生效

说明：

- 评论按 `data-mapping="pathname"` 映射，中英文文章各自对应一条 Discussion
- 主题通过 `public/giscus-pixel.css` 自定义，giscus 在 iframe 中运行，`data-theme` 使用绝对 URL：`https://chunyupcy.github.io/pixel-desk/giscus-pixel.css?v=1`
- `Comments` 组件在文章页底部，`.giscus` 内由客户端注入 `https://giscus.app/client.js`
- 未配置 `repoId/categoryId` 时会显示友好的占位提示（当前状态），不会报错
- 国内网络访问 giscus（依赖 GitHub）可能较慢；组件已隔离，可在未来替换成 Waline 等方案

## 自定义域名 / 迁移注意

- 换域名：更新 `SITE.origin`、`SITE.basePath`、`waku.config.ts`、`public/robots.txt`、`public/404.html`、`design/tokens/tokens.json` 中的 giscus theme URL
- 如打开自定义域名后出现 301 尾斜杠问题：检查站内链接与 `scripts/serve-pages.mjs` 的路由模拟；必要时统一尾斜杠或加 404 回退页
