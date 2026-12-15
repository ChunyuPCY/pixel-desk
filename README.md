# pixel-desk

> 把桌面折腾成喜欢的样子 —— ChunyuPCY 的个人博客：键盘、终端工具、像素风和日常。

- 线上地址：https://chunyupcy.github.io/pixel-desk/
- 仓库：https://github.com/ChunyuPCY/pixel-desk
- 技术栈：**Waku 1.0 (React 19 RSC) · Vite+ · Tailwind CSS 4 · Three.js (React Three Fiber) · Blender · giscus · GitHub Pages**

## 已实现（MVP）

- 像素风视觉系统：奶油纸色 + 墨色硬边框 + 马卡龙撞色，Fusion Pixel 中文像素字体 + Silkscreen 英文像素字体
- 首页：实拍/像素切换 Hero、最新文章、硬件实验室入口、关于卡片
- 博客：MDX 内容、分类筛选（键盘与外设 / 终端工具 / 个人日常）、文章页目录、Shiki 代码高亮、上下篇、RSS / sitemap
- 硬件实验室：
  - `/lab/adept` — Ploopy Adept 轨迹球（3-pin ZMK BLE 改造）
  - `/lab/keypoint` — ZitaoTech KEYPOINT 分体键盘
  - Blender 建模的像素化低模 GLB + Three.js 实时爆炸图（滑杆、一键展开/组装、自动旋转、分组筛选、点选零件高亮与说明）
  - 无 WebGL / 减少动态效果 / 模型加载前：显示 Blender 渲染的静态像素爆炸图
- 中英文骨架：中文在根路径，英文在 `/en`，Header 右上角 `文/A` 切换；文章通过 `translationKey` 关联翻译
- 评论：giscus（GitHub Discussions）+ 像素风自定义主题 `public/giscus-pixel.css`（滚动到附近才加载）
- 部署：GitHub Actions 自动构建并发布 `dist/public` 到 GitHub Pages（basePath `/pixel-desk/`）

## 本地开发

要求：Node.js ≥ 22.18（CI 用 24）、pnpm 10。

```bash
pnpm install
pnpm dev          # http://localhost:3000/pixel-desk/
```

常用命令：

| 命令 | 说明 |
| --- | --- |
| `pnpm dev` | Waku 开发服务器（带 HMR） |
| `pnpm build` | 静态构建，输出到 `dist/public` |
| `pnpm start` | 用 Waku Node 服务器预览构建产物 |
| `node scripts/serve-pages.mjs` | 本地模拟 GitHub Pages 项目站点：http://localhost:4173/pixel-desk/ |
| `pnpm check` | Vite+ 统一检查（Oxfmt 格式化 + Oxlint） |
| `pnpm lint` / `pnpm fmt` | 单独 lint / 格式化（`pnpm exec vp check --fix` 自动修复） |
| `pnpm test` | Vitest（i18n 路径、内容加载、翻译关联等） |
| `pnpm exec tsc --noEmit` | TypeScript 严格类型检查 |
| `pnpm new:post --slug my-post --category terminal` | 新建 MDX 草稿 |
| `bash scripts/build-models.sh` | 重新运行 Blender 建模 + 渲染 + 像素化海报 |
| `bash scripts/optimize-photos.sh` | 从实拍原图重新生成 web/像素化照片 |

> 说明：Waku 使用自己的 `waku.config.ts` 和 `waku dev/build`；Vite+ 负责格式化、lint、单测、任务与依赖管理，配置文件是 `vite.config.ts`。两者互不干扰。

## 目录结构

```
pixel-desk/
├─ src/
│  ├─ pages/                  # Waku 文件路由（中文根路径 + en/ 英文镜像 + _api 静态订阅）
│  ├─ components/
│  │  ├─ pages/               # 中英共享页面组件（首页/博客/实验室/关于）
│  │  └─ three/               # HardwareViewer（懒加载 + 降级）与 HardwareScene（R3F 爆炸图）
│  ├─ data/hardware/          # Adept / KEYPOINT 的零件、分组、爆炸向量、规格、链接
│  ├─ config/site.ts          # 站点资料、basePath、GitHub、giscus 配置
│  ├─ i18n/index.ts           # 中英文文案字典、分类、locale 路径工具
│  ├─ lib/                    # MDX 解析与渲染、RSS/sitemap、basePath 工具
│  └─ styles.css              # Tailwind 4 主题、像素 UI 组件类、文章排版
├─ private/content/posts/     # MDX 文章（zh/ 与 en/），只在构建/服务端读取
├─ public/
│  ├─ models/                 # adept.glb / keypoint.glb
│  ├─ images/                 # avatar、实拍(real/pixel)、Blender 像素海报、favicon
│  ├─ giscus-pixel.css        # giscus 自定义主题
│  ├─ 404.html / .nojekyll / robots.txt
├─ assets-src/
│  ├─ photos/originals/       # 你提供的两张桌面实拍原图
│  └─ blender/
│     ├─ scripts/             # bpy 建模脚本（build_adept.py / build_keypoint.py / blender_common.py）
│     ├─ adept/ keypoint/     # .blend 源文件
│     ├─ renders/             # Blender 原始渲染 PNG（640×400 Eevee 正交）
│     └─ addons/              # Blender Pixel Kit 安装包备份（v1.3 / v1.3.1）
├─ design/tokens/tokens.json  # 设计令牌（与 src/styles.css 同步）
├─ docs/                      # 架构、内容、3D 管线、部署、许可说明
├─ scripts/                   # 本地 Pages 预览、新建文章、素材处理脚本
└─ .github/workflows/deploy-pages.yml
```

## 接下来可以做的事

- [ ] 在 GitHub 仓库安装 [giscus App](https://github.com/apps/giscus)，然后把 `src/config/site.ts` 的 `SITE.giscus.enabled` 改为 `true`（repoId/categoryId 已填好，当前显示占位提示）
- [ ] 补充个人简介 / 头像 / 社交链接（`src/config/site.ts`）
- [ ] 写更多文章、补英文翻译
- [ ] 用 Figma MCP 把 `design/README.md` 里的页面结构落成 Figma 文件
- [ ] 给 KEYPOINT 模型补键帽图标贴花与更精确的内部结构；给 Adept 的按钮加编号标识
- [ ] 绑定自定义域名（将 `src/config/site.ts` 与 `waku.config.ts` 的 basePath 改为 `/`）

更多文档见 [docs/](docs/)。
