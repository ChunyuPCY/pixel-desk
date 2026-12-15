# 内容写作指南

## 文章位置

```
private/content/posts/zh/<slug>.mdx   # 中文（默认）
private/content/posts/en/<slug>.mdx   # 英文
```

文件 slug 就是 URL：`zh/adept-zmk-ble-mod.mdx` → `/blog/adept-zmk-ble-mod`。

## Frontmatter

```yaml
---
title: 把 Ploopy Adept 改成 ZMK 蓝牙轨迹球
date: '2026-12-10'              # YYYY-MM-DD，列表按它倒序
category: keyboard              # keyboard | terminal | daily
tags: [ZMK, 轨迹球, 硬件改造]
summary: 一句话摘要，出现在列表卡片、文章头部和 RSS。
cover: /images/photos/xxx.webp  # 可选；自动加 basePath，文章头部与列表封面使用
coverAlt: 图片替代文本           # 可选
translationKey: adept-zmk-ble-mod  # 关联中英文翻译的稳定 key
featured: true                  # 可选，显示 ★ 精选
draft: false                    # true 时不会生成页面、不出现在列表
---
```

- 字段校验在 `src/lib/posts.ts` 的 zod schema；格式不对构建会直接报错并指出文件
- 摘要和正文支持 MDX：Markdown 语法 + JSX（默认组件：`a`、`img` 自定义了 basePath 处理和样式，不暴露任意组件）
- 代码块由 `rehype-pretty-code` + Shiki（`github-dark-default`）高亮，支持 ` ```dts `、` ```bash `、` ```lua ` 等语言；`title="..."` 会生成代码块标题
- 二级/三级标题自动生成 id 并汇总到右侧目录；中文标题可直接用
- 图片：`![alt](/images/photos/xxx.webp)`，路径相对 `public/`，`/images/...` 开头会自动补上 `/pixel-desk/` 前缀
- 草稿发布：把 `draft: true` 改成 `false` 或删除该行；记得重新构建（push 到 `main` 触发部署）
- 摘要里不要放首图来"凑封面"：封面用 frontmatter `cover` 即可，否则文章页会出现两遍

## 新建文章

```bash
pnpm new:post --slug my-new-post --category terminal --locale zh --title "标题" --summary "摘要"
```

生成的文件默认 `draft: true`，写完改 `false`。

## 分类

| slug | 中文名 | 英文名 | 卡片色 |
| --- | --- | --- | --- |
| `keyboard` | 键盘与外设 | Keyboards & gear | 粉 `#f2b5c0` |
| `terminal` | 终端工具 | Terminal tools | 蓝 `#a9d3df` |
| `daily` | 个人日常 | Daily notes | 薄荷 `#b8e2cf` |

新增分类：改 `src/i18n/index.ts` 的 `CATEGORIES` 与中英文案 + `src/components/category-badge.tsx` 的样式，sitemap 会自动包含。

## 中英翻译

- 在 `en/` 下建一个 mdx，`translationKey` 与中文文章一致即可自动关联；slug 可以不同
- 文章页会显示"用另一种语言阅读"链接；没有译文的文章不会出现在英文列表
- 英文 UI 文案在 `src/i18n/index.ts` 的 `en` 字典

## 图片

- 实拍原图放 `assets-src/photos/originals/`，用 `bash scripts/optimize-photos.sh` 生成 `-real.webp` 与 `-pixel.webp`
- 像素化规则：缩到 192×108 → Floyd–Steinberg 抖动 → 限制 20 色 → 最近邻放大到 1536×864
- 文章 `cover`、`img` 与卡片都使用 `image-rendering: pixelated`（照片本身是像素版时观感最佳；real 版本保持普通渲染）

## RSS / sitemap

- 构建时自动生成：`/rss.xml`（中文）、`/en/rss.xml`、`/sitemap.xml`
- 无需手动更新；新增文章或页面后会自动出现在其中

## 个人资料与站点信息

`src/config/site.ts`：站点名、描述、作者昵称/头像/简介/所在地、GitHub、giscus 配置、导航。
占位资料：显示名 `ChunyuPCY`、头像来自 GitHub（`public/images/avatar.webp` + `avatar.png`）、所在地苏州、简介为初始占位；随时可替换 `public/images/avatar.*` 与 `SITE.author` 文案。

评论开关：`SITE.giscus.enabled`；安装 giscus App 前保持 `false`，安装后改为 `true` 即可，详见 [DEPLOY.md](DEPLOY.md)。
