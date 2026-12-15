# Design

这个目录存放设计相关的源文件与交付物：

- `tokens/tokens.json` — 设计令牌（颜色 / 字体 / 网格 / 阴影 / 硬件色板 / giscus 配置）。实现层在 `src/styles.css` 的 `@theme` 中，改色时两处同步。
- `figma/` — 预留：Figma 导出的 SVG、组件截图、交互原型说明。后续用 Figma MCP 创建文件时把导出的资源放这里。

## Figma 文件建议结构

1. `00 Cover`：项目名、风格关键词、链接到仓库
2. `01 Tokens`：颜色（paper / ink / pastel / tomato）、字体、8px 网格、硬阴影
3. `02 Components`：PixelButton、PixelTag、PixelCard、PostCard、TerminalWindow、PartsPanel、ExplodeSlider、SpecTable、Footer
4. `03 Pages`：首页、博客列表、文章详情、实验室入口、Adept / KEYPOINT 实验室、关于
5. `04 Prototype`：首页 → 实验室 → 拖动爆炸滑杆 → 选中零件卡片
6. `05 Handoff`：SVG 图标、OG 模板、3D 静态海报（已由 Blender 输出到 `public/images/renders/`）

## 当前落地页面的视觉规则

- 背景：奶油纸色 `#efe9da` + 16px 淡网格
- 所有卡片/按钮：2px 墨色实线边框 + 无模糊硬阴影（2/4/6px 偏移）
- 圆角一律为 0；不使用模糊阴影与渐变按钮
- 分类色：键盘=粉、终端=蓝、日常=薄荷；强调色=番茄红
- 字体：中文标题/导航/标签用 Fusion Pixel（12px 像素字体），英文标签用 Silkscreen，正文用系统无衬线，代码用等宽
- 实拍照片：原图（`*-real.webp`）与 8-bit 抖动像素版（`*-pixel.webp`）成对出现，可切换
- 3D：像素化低模 + 低保真画布（dpr 0.55 + `image-rendering: pixelated`）+ 奶油底
