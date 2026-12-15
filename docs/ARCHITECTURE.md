# 架构说明

## 渲染模型：纯静态

Waku 的页面/布局默认 `render: 'static'`，构建时预渲染到 `dist/public`：

- 所有页面显式导出 `getConfig = async () => ({ render: 'static' })`
- 动态段（`blog/[slug]`、`lab/[device]`、`blog/category/[category]`）通过 `staticPaths` 在构建时枚举
- 不使用动态 API 路由、Server Actions、运行时 middleware
- RSS / sitemap 用 `_api/*.xml.ts` 静态路由，构建时生成 `rss.xml`、`en/rss.xml`、`sitemap.xml`
- 站内导航由 Waku `<Link>` 完成客户端软导航，RSC payload 位于 `dist/public/RSC/`，构建产物必须整体发布

## basePath

GitHub Pages 项目站点地址是 `https://chunyupcy.github.io/pixel-desk/`，因此：

- `waku.config.ts`：`basePath: process.env.WAKU_BASE_PATH || '/pixel-desk/'`
- `src/config/site.ts`：`basePath: '/pixel-desk/'`（客户端也要用，不能读 `process.env`）
- 静态资源统一走 `src/lib/paths.ts` 的 `withBase()`（幂等，已带前缀不会重复添加）；Waku 的 `<Link>` 和构建产物里的 `assets/`、`RSC/` 由 Waku/Vite 自动加前缀
- 绑自定义域名时两处都改成 `/`，并同步更新 `SITE.origin`、`public/robots.txt`、404 页的返回链接

## 目录与数据流

```
private/content/posts/{zh,en}/*.mdx
        │  gray-matter + zod 校验 frontmatter
        ▼
src/lib/posts.ts  ── getPosts / getPost / renderMdx(evaluate + remark-gfm + rehype-slug + rehype-pretty-code)
        │
        ├─► 页面组件 src/components/pages/*（Server Components，静态渲染）
        └─► feed.ts（RSS / sitemap）

src/data/hardware/adept.ts
        │  HardwareDevice（intro / specs / parts / groups / explode 向量 / 链接）
        ▼
LabDevicePage ──► HardwareViewer（'use client'）──► React.lazy(() => HardwareScene)（R3F）
```

## 交互组件（Client Components）

| 组件 | 说明 |
| --- | --- |
| `SiteHeader` | `useRouter().path` 判断 locale / 当前导航高亮；右上角语言切换；同步 `<html lang>` |
| `SiteFooter` | 根据路径判断 locale，显示对应文案 |
| `PhotoCompare` | 实拍 ↔ 像素化照片切换，两组图片共用 16:9 容器 |
| `Comments` | 若配置了 giscus repoId/categoryId，则注入 giscus script（使用绝对 URL 的自定义主题 CSS）；否则显示占位提示 |
| `HardwareViewer` | 视口进入 20% 时自动挂载 3D；检测 `prefers-reduced-motion` 与 WebGL；出错由 ErrorBoundary 回退静态海报；controls（爆炸滑杆、全部展开/一键组装、自动旋转）、分组筛选、零件列表、选中详情 |
| `HardwareScene` | R3F `<Canvas dpr={0.55} flat>` + `image-rendering: pixelated` 实现像素化观感；`useGLTF` 加载模型；每个顶层节点对应 `HardwarePart.id`，`useFrame` 里用 `MathUtils.damp` 向 `base + explodeVector * k` 插值；选中/悬停通过克隆材质的 emissive 高亮；`OrbitControls` 负责旋转/缩放；`onPointerMissed` 取消选择 |

### 3D 性能与降级

- `HardwareScene`（three + fiber + drei）是独立动态 chunk（gzip ~270KB），只在用户滚到实验室查看器附近才下载
- 模型大小：`adept.glb` ≈ 264KB，`keypoint.glb` ≈ 969KB；无外部纹理/HDRI
- 首屏/加载中/降级显示的是 1280×800 WebP 像素海报（~30KB/张）
- 画布以 0.55 倍分辨率渲染并 CSS 最近邻放大，降低 GPU 填充压力并得到像素颗粒感
- `prefers-reduced-motion` 时不加载 3D，滑杆与旋转的阻尼/动画在 3D 中也有上限 dt 防止跳变

## i18n

- 中文在根路径，英文在 `/en/*`；`src/pages/en/**` 是薄路由壳，复用 `src/components/pages/*` 的共享组件并传入 `locale="en"`
- UI 文案集中在 `src/i18n/index.ts`，`MessageKey` 保证中英字典 key 一致（有单测）
- 内容按 locale 分目录：`private/content/posts/zh` 与 `en`；`translationKey` 关联同一篇文章的不同语言版本
- 只有存在译文的文章才会生成对应语言路由；文章页顶部有「用另一种语言阅读」提示；Header 语言切换对没有英文版的文章回退到 `/en/blog`
- 目前英文只有 1 篇种子文章，其余文章在英文列表不显示

## 已知取舍 / 后续

- Waku 1.0 还是 RC（当前锁定 `1.0.0-rc.6`）；升级时关注 `_root.tsx`、Link 类型与静态生成约定
- GitHub Pages 对无尾斜杠路径会 301 到带尾斜杠，已实测站内软导航、RSC 跳转、子路径静态资源均正常；如未来 Waku 改动路由格式，用 `scripts/serve-pages.mjs` + 线上冒烟测试复查
- giscus 需要仓库为 public、开启 Discussions 并安装 giscus GitHub App；评论区未配置时页面正常显示占位
