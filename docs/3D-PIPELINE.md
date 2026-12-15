# 3D 管线：Blender → glTF → Three.js 爆炸图

## 工具与版本

- Blender 5.3.1（`/Applications/Blender.app`，CLI：`/opt/homebrew/bin/blender`）
- 建模方式：**bpy Python 脚本程序化建模**，脚本在 `assets-src/blender/scripts/`
  - `blender_common.py`：材质/几何/合并/渲染/导出/grid 公共函数
  - `build_adept.py`：Ploopy Adept 轨迹球（2,864 面）
  - `build_keypoint.py`：KEYPOINT 分体键盘（6,996 面）
- **Blender Pixel Kit v1.3.1**（SouthernShotty，GPL，Blender 4.0+；安装包备份在 `assets-src/blender/addons/`）
  - 已从 `blender_pixel_kit_v1.3.1.zip` 解压安装到 `~/Library/Application Support/Blender/5.3/scripts/addons/blender_pixel_kit`，通过 `blender --background --python-expr "bpy.ops.preferences.addon_enable(module='blender_pixel_kit')"` 启用并保存偏好
  - 侧栏位置：3D 视图 `N` → **Pixel Kit**；提供一键低分辨率像素渲染设置、像素/等距相机、视口像素预览、alpha 描边、Flat/Toon/Image to Pixel 材质、相机像素网格
  - 用途：在 Blender 里做像素风 look-dev、等距渲染、文章封面/OG 图；`build_*.py` 的自动海报渲染使用 Eevee 正交相机，随后用 ImageMagick 统一做像素化，保证 CI/无插件环境也能复现
  - 注意：Pixel Kit 是 Blender 端渲染工作流插件，不参与浏览器实时渲染；Three.js 的像素观感靠低 DPR 画布 + `image-rendering: pixelated` + 平直光照还原
- 后期：ImageMagick（`magick`）做照片/海报像素化与 WebP 转换

## 一键重建

```bash
bash scripts/build-models.sh
# 等价于：
blender --background --python assets-src/blender/scripts/build_adept.py
blender --background --python assets-src/blender/scripts/build_keypoint.py
# 然后对 renders/*.png 做：320x200 → 抖动 24 色 → 最近邻 1280x800 → WebP q90
```

输出：

| 文件 | 说明 |
| --- | --- |
| `public/models/adept.glb` | 约 264KB，glTF 2.0 二进制，Y-up |
| `public/models/keypoint.glb` | 约 969KB |
| `assets-src/blender/{adept,keypoint}/*.blend` | 装配态源文件（导出 GLB 之后才为海报渲染偏移零件，源文件保持装配态） |
| `assets-src/blender/renders/*-{assembled,exploded}.png` | Eevee 正交渲染，640×400，奶油底 |
| `public/images/renders/*-exploded.webp` | 站点用像素化海报（静态降级 / 加载前占位 / 首页卡片） |

## 零件命名约定（关键）

每个顶层 Blender 物体（合并后）的名字 = `HardwarePart.id`，必须与 `src/data/hardware/adept.ts` 一致：

- **Adept**：`ball`、`top_shell`、`buttons`、`switches`、`pcb`、`bearings`、`base`、`ble_mod`
- **KEYPOINT**：`keycaps`、`switches`、`modules`、`top_case`、`pcb`、`battery`、`bottom_case`

Blender 导出 glTF 时以 Y-up 输出（Blender X→X，Z→Y，Y→−Z）。GLB 中每个零件都是独立顶层节点，原点在各自装配位置；Three.js 端读取 `gltf.scene.children`，按名字匹配到零件数据，用 `base + explodeVector * explode * 0.8` 计算爆炸位置。

### 爆炸向量

`explode: [x, y, z]` 使用 **Three.js 坐标系（x 向右、y 向上、z 朝向观察者）**，在 `src/data/hardware/adept.ts` 的 `parts` 中维护。静态海报渲染时由 `apply_explode()` 换算回 Blender 坐标（`[x, -z, y]`）并乘以 0.85。调整爆炸方向只需改数据，无需重新导出模型。

### 新增/修改零件

1. 在 Blender 脚本里修改几何或新增子件，把同一零件合并成一个物体并用约定名字命名
2. 在数据文件的 `parts` 增加/修改条目（id、分组、中文/英文名与说明、爆炸向量）
3. 运行 `bash scripts/build-models.sh`，本地预览 `/lab/<device>/` 查看效果

## 视觉与性能约束

- 目标：单设备 GLB < 1.5MB、三角/多边形数 < 10k、无外部贴图、单一 GLB 内材质数量适中
- 材质：Principled BSDF 纯色 + 少量金属度/粗糙度/自发光（KEYPOINT 的 LCD 屏幕），色值由实拍取色并做 sRGB→linear 转换
- 渲染：Three.js `<Canvas flat dpr={0.55} gl={{ antialias: false }}>`；材质 `flatShading = true`，克隆后单独控制 emissive 高亮
- 相机：数据文件 `model.camera` / `model.target`；`OrbitControls` 限制 `enablePan=false`、`minDistance=7`、`maxDistance=36`
- 降级：WebGL 检测失败、`prefers-reduced-motion`、ErrorBoundary 捕获 → 展示静态像素海报并显示说明；Suspense 加载中显示占位条

## 模型说明

两件模型都是依据公开资料与实拍重新制作的**像素化低模示意**，用于展示装配关系与设计特征，不是可打印 CAD：

- Adept 的轴承/摩擦垫/开关/传感器位置参考 Ploopy 开源硬件文档与实拍；KEYPOINT 的键位数量与内部组件做了视觉化简化（如每半 20 个主/拇指键 + 2 个迷你键 + 模块屏幕/旋钮）
- 真实工程资料请前往各设备开源仓库（链接见 `src/data/hardware/adept.ts` 与 `/docs/LICENSES.md`）
