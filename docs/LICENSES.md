# 许可与署名

## 本站内容与代码

- 文章、实拍照片（`assets-src/photos/originals/` 及由其衍生的 `public/images/photos/*`）、站点代码：© ChunyuPCY，除特别说明外保留所有权利。
- 站点当前未声明开源许可证；如果希望代码以 MIT 等方式开源，在仓库根目录补充 `LICENSE` 文件即可。

## 3D 模型与开源硬件

### Ploopy Adept（轨迹球）

- 硬件设计来源：[ploopyco/adept-trackball](https://github.com/ploopyco/adept-trackball)
- 硬件设计许可：**CERN Open Hardware Licence Version 2 – Strongly Reciprocal (CERN-OHL-S-2.0)**
- 本站 `public/models/adept.glb` 与 `assets-src/blender/adept/adept.blend` 依据公开硬件文档与作者实拍重新制作的**像素化低模示意**，非官方 CAD，不代表 Ploopy 官方；如构成对开源硬件的衍生作品，按 CERN-OHL-S-2.0 要求署名并保持相同许可
- 固件改造配置（ZMK）：[ChunyuPCY/zmk-config-adept](https://github.com/ChunyuPCY/zmk-config-adept)（fork，遵循上游许可）

### ZitaoTech KEYPOINT（分体键盘）

- 硬件/固件资料：[ZitaoTech](https://zitao.tech/gallery) / [DZT970525/KEYPOINT](https://github.com/DZT970525/KEYPOINT)（MIT）
- 作者 ZMK 配置：[ChunyuPCY/zmk-config-KEYPOINT](https://github.com/ChunyuPCY/zmk-config-KEYPOINT)（fork）
- 本站 `public/models/keypoint.glb` 为依据公开资料（尺寸：每半 140.5×124.3×31.6mm、60 MX 键 + 4 迷你键 + 双旋钮、双 LPM LCD、TrackPoint + 触控板等）与实拍重新制作的**像素化低模示意**，对内部结构和键位数量做了视觉化简化，非官方 CAD

## 工具与字体

| 资源 | 许可 | 说明 |
| --- | --- | --- |
| [Blender](https://www.blender.org/) 5.3.1 | GPL | 建模与渲染工具 |
| [Blender Pixel Kit](https://superhivemarket.com/products/blender-pixel-kit) v1.3.1（SouthernShotty） | GPL | 安装包备份在 `assets-src/blender/addons/`，用于 Blender 内像素风渲染工作流；不是浏览器端运行时的一部分 |
| [Fusion Pixel Font](https://github.com/TakWolf/fusion-pixel-font) 12px proportional zh_hans（v2026.11.10） | SIL Open Font License 1.1 | `src/assets/fonts/fusion-pixel-zh-hans.woff2`，中文像素标题/导航字体 |
| [Silkscreen](https://fonts.google.com/specimen/Silkscreen)（Google Fonts / Fontsource） | SIL Open Font License 1.1 | `src/assets/fonts/silkscreen-*.woff2`，英文像素标签字体 |
| [Waku](https://waku.gg/) 1.0.0-rc.6 | MIT | React RSC 框架 |
| [Vite+](https://viteplus.dev/) 1.10 | MIT | 工具链（lint/format/test/task） |
| [Tailwind CSS](https://tailwindcss.com/) 4 | MIT | 样式框架 |
| [Three.js](https://threejs.org/) / React Three Fiber / drei | MIT | 3D 渲染 |
| [giscus](https://giscus.app/) | MIT | 基于 GitHub Discussions 的评论组件 |

## 参考与灵感

- [zitao.tech/gallery](https://zitao.tech/gallery) — ZitaoTech 官网的产品展示与 3D assembly viewer（爆炸图/装配检视与开源资料栏）为本站硬件实验室的交互与信息组织提供了灵感；未直接使用该站素材
- 实拍照片由 ChunyuPCY 提供，经 8-bit 抖动/像素化处理用于站点视觉
