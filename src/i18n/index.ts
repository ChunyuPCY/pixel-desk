export const LOCALES = ['zh', 'en'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'zh';

export const CATEGORIES = ['keyboard', 'terminal', 'daily'] as const;
export type Category = (typeof CATEGORIES)[number];

const zh = {
  'nav.home': '首页',
  'nav.blog': '博客',
  'nav.lab': '实验室',
  'nav.about': '关于',
  'lang.switch': 'EN',
  'lang.switchAria': 'Switch to English',
  'site.tagline': '键盘 · 终端 · 日常',
  'hero.kicker': 'HELLO, WORLD',
  'hero.title1': '把桌面折腾成',
  'hero.title2': '喜欢的样子',
  'hero.desc':
    '键盘、终端工具、像素风和日常。这里记录我在桌面上的折腾，也收藏那些让敲代码变好玩的小东西。',
  'hero.ctaRead': '读最新文章',
  'hero.ctaLab': '进入硬件实验室',
  'hero.status1': '3 个分类',
  'hero.status2': '2 台设备 3D',
  'hero.status3': '无限折腾',
  'hero.photoAlt': '我的桌面实拍：KEYPOINT 分体键盘两半与 Ploopy Adept 轨迹球',
  'hero.photoBadge': '实拍 · 像素化',
  'sections.latest': '最新文章',
  'sections.latestMore': '全部文章',
  'sections.lab': '硬件实验室',
  'sections.labMore': '打开实验室',
  'sections.labDesc': 'Blender 像素化低模 + Three.js 实时爆炸图，拆开看看每天摸的设备里有什么。',
  'sections.about': '关于这张桌子',
  'sections.aboutBody':
    '在苏州写代码，喜欢一切能上手的工具。这个博客用 Waku + React + Three.js 搭建，硬件模型在 Blender 里建模，评论放在 GitHub Discussions。',
  'sections.aboutMore': '关于我',
  'sections.realTitle': '实拍 vs 像素',
  'sections.realDesc': '左边是桌面实拍，右边是 8-bit 抖动处理。3D 模型和渲染图都从这里取色。',
  'blog.title': '博客',
  'blog.desc': '键盘、终端工具和个人日常。',
  'blog.all': '全部',
  'blog.filterLabel': '按分类筛选',
  'blog.empty': '这个分类下还没有文章。',
  'blog.readMore': '继续阅读',
  'blog.readTime': '分钟阅读',
  'blog.backToBlog': '返回博客',
  'blog.toc': '目录',
  'blog.comments': '评论',
  'blog.commentsIntro': '评论由 giscus 驱动，使用 GitHub 账号登录，数据存放在 GitHub Discussions。',
  'blog.commentsPending': '评论区正在接线：在 GitHub 仓库安装 giscus App 之后即可开聊。',
  'blog.prev': '上一篇',
  'blog.next': '下一篇',
  'blog.latest': '最新',
  'blog.featured': '精选',
  'blog.categoryLabel': '分类',
  'blog.tagLabel': '标签',
  'blog.postNotFound': '没有找到这篇文章',
  'categories.keyboard.name': '键盘与外设',
  'categories.keyboard.desc': '键位、固件、轨迹球，还有桌面上那些按起来很爽的东西。',
  'categories.terminal.name': '终端工具',
  'categories.terminal.desc': 'CLI、TUI、dotfiles 和让日常更顺手的开发工具。',
  'categories.daily.name': '个人日常',
  'categories.daily.desc': '折腾、拍照、生活，以及一些不成体系的碎碎念。',
  'lab.title': '硬件实验室',
  'lab.desc': '两台每天在用的设备，拆成零件看一看。拖动滑杆拉起爆炸图，点零件查看细节。',
  'lab.viewerTitle': '3D 爆炸图',
  'lab.explode': '爆炸程度',
  'lab.assemble': '一键组装',
  'lab.explodeAll': '全部展开',
  'lab.autoRotate': '自动旋转',
  'lab.parts': '零件列表',
  'lab.groups': '分组',
  'lab.groupAll': '全部',
  'lab.selected': '已选零件',
  'lab.clear': '取消选择',
  'lab.clickHint': '拖动旋转 · 滚轮缩放 · 点击模型或列表选中零件',
  'lab.loading': '正在加载 3D 模型…',
  'lab.load3d': '加载 3D 交互',
  'lab.load3dHint': '模型约 1MB，只在需要时加载。',
  'lab.posterAlt': '设备爆炸图静态海报',
  'lab.fallbackTitle': '静态爆炸图',
  'lab.fallbackHint': '当前环境不支持 WebGL 或已开启减少动态效果，为你展示静态渲染图。',
  'lab.specs': '规格',
  'lab.highlights': '我在用的功能',
  'lab.links': '相关链接',
  'lab.license': '许可与说明',
  'lab.back': '返回实验室',
  'lab.otherDevice': '看另一台设备',
  'lab.modelNote': '像素化低模 · 实时交互',
  'lab.webglError': '3D 场景初始化失败，已切换到静态图。',
  'lab.retry': '重试',
  'about.title': '关于',
  'about.kicker': 'ABOUT THIS DESK',
  'about.intro': '你好，我是 ChunyuPCY，一名在苏州的开发者。',
  'about.p1':
    '这里是我的个人博客，主要写三件事：我喜欢的键盘和外设、让开发更顺手的终端工具，以及一些生活日常。',
  'about.p2':
    '站名 pixel-desk 来自我的桌面：两半 KEYPOINT 键盘夹着一只改过 ZMK 蓝牙的 Ploopy Adept 轨迹球。我喜欢像素风的直白和颗粒感，所以把整个站点也做成了这样——低分辨率、硬边框、马卡龙撞色。',
  'about.p3':
    '本站用 Waku（React）构建，部署在 GitHub Pages；3D 爆炸图用 Blender 建模、Three.js 渲染；评论通过 giscus 存放在 GitHub Discussions。',
  'about.gearTitle': '桌面装备',
  'about.gear': 'KEYPOINT 分体键盘 · Ploopy Adept 轨迹球 · MacBook · 一堆折腾中的 dotfiles',
  'about.linksTitle': '找到我',
  'about.contact': 'GitHub',
  'about.placeholderNote': '个人简介与头像为初始占位，可在 src/config/site.ts 修改。',
  'footer.built': '用 Waku + React + Three.js 搭建',
  'footer.source': '源码',
  'footer.rss': 'RSS',
  'footer.rights': '保留所有权利',
  'footer.pixel': '像素风 · 手工打造',
  'notFound.title': '404 · 页面走丢了',
  'notFound.desc': '这个地址不存在，可能是键位按错了。',
  'notFound.back': '回到首页',
} as const;

export type MessageKey = keyof typeof zh;

const en: Record<MessageKey, string> = {
  'nav.home': 'Home',
  'nav.blog': 'Blog',
  'nav.lab': 'Lab',
  'nav.about': 'About',
  'lang.switch': '中文',
  'lang.switchAria': '切换到中文',
  'site.tagline': 'KEYBOARDS · TERMINAL · DAILY',
  'hero.kicker': 'HELLO, WORLD',
  'hero.title1': 'Tinker your desk',
  'hero.title2': 'into a happy place',
  'hero.desc':
    'Keyboards, terminal tools, pixel art and daily notes. A small log of desk tinkering and the things that make coding fun.',
  'hero.ctaRead': 'Read the latest',
  'hero.ctaLab': 'Enter the hardware lab',
  'hero.status1': '3 categories',
  'hero.status2': '2 devices in 3D',
  'hero.status3': 'endless tinkering',
  'hero.photoAlt': 'My desk: two KEYPOINT halves with a Ploopy Adept trackball in the middle',
  'hero.photoBadge': 'PHOTO · PIXELIZED',
  'sections.latest': 'Latest posts',
  'sections.latestMore': 'All posts',
  'sections.lab': 'Hardware lab',
  'sections.labMore': 'Open the lab',
  'sections.labDesc':
    'Pixel-styled low-poly models made in Blender plus a real-time Three.js exploded view. Take apart the gear I use every day.',
  'sections.about': 'About this desk',
  'sections.aboutBody':
    'I write code in Suzhou and love tools you can touch. This blog is built with Waku + React + Three.js; the hardware models are made in Blender and comments live in GitHub Discussions.',
  'sections.aboutMore': 'About me',
  'sections.realTitle': 'Photo vs. pixels',
  'sections.realDesc':
    'On the left is the real desk photo, on the right an 8-bit dithered take. The 3D models and palettes are sampled from it.',
  'blog.title': 'Blog',
  'blog.desc': 'Keyboards, terminal tools and daily notes.',
  'blog.all': 'All',
  'blog.filterLabel': 'Filter by category',
  'blog.empty': 'No posts in this category yet.',
  'blog.readMore': 'Continue reading',
  'blog.readTime': 'min read',
  'blog.backToBlog': 'Back to blog',
  'blog.toc': 'Contents',
  'blog.comments': 'Comments',
  'blog.commentsIntro':
    'Comments are powered by giscus with a GitHub account and stored in GitHub Discussions.',
  'blog.commentsPending':
    'Comments are being wired up: install the giscus app on the GitHub repo to start chatting.',
  'blog.prev': 'Previous',
  'blog.next': 'Next',
  'blog.latest': 'Latest',
  'blog.featured': 'Featured',
  'blog.categoryLabel': 'Category',
  'blog.tagLabel': 'Tags',
  'blog.postNotFound': 'Post not found',
  'categories.keyboard.name': 'Keyboards & gear',
  'categories.keyboard.desc':
    'Keymaps, firmware, trackballs and other things that feel good to press.',
  'categories.terminal.name': 'Terminal tools',
  'categories.terminal.desc': 'CLIs, TUIs, dotfiles and developer tools that smooth out the day.',
  'categories.daily.name': 'Daily notes',
  'categories.daily.desc': 'Tinkering, photos, life and loosely organized thoughts.',
  'lab.title': 'Hardware lab',
  'lab.desc':
    'Two devices I use every day, taken apart. Drag the slider to explode the view and click a part for details.',
  'lab.viewerTitle': '3D exploded view',
  'lab.explode': 'Explode',
  'lab.assemble': 'Assemble',
  'lab.explodeAll': 'Explode all',
  'lab.autoRotate': 'Auto rotate',
  'lab.parts': 'Parts',
  'lab.groups': 'Groups',
  'lab.groupAll': 'All',
  'lab.selected': 'Selected part',
  'lab.clear': 'Clear selection',
  'lab.clickHint': 'Drag to orbit · Scroll to zoom · Click the model or a part to inspect',
  'lab.loading': 'Loading 3D model…',
  'lab.load3d': 'Load interactive 3D',
  'lab.load3dHint': 'The model is about 1MB and only loads on demand.',
  'lab.posterAlt': 'Static poster of the exploded device',
  'lab.fallbackTitle': 'Static exploded view',
  'lab.fallbackHint':
    'WebGL is unavailable or reduced motion is on, so here is a static pixel render instead.',
  'lab.specs': 'Specs',
  'lab.highlights': 'What I use',
  'lab.links': 'Links',
  'lab.license': 'License & notes',
  'lab.back': 'Back to lab',
  'lab.otherDevice': 'See the other device',
  'lab.modelNote': 'Pixel low-poly · real-time',
  'lab.webglError': '3D scene failed to start, showing the static poster.',
  'lab.retry': 'Retry',
  'about.title': 'About',
  'about.kicker': 'ABOUT THIS DESK',
  'about.intro': 'Hi, I am ChunyuPCY, a developer based in Suzhou.',
  'about.p1':
    'This is my personal blog. It mainly covers three things: keyboards and gear I love, terminal tools that make development smoother, and odds and ends of daily life.',
  'about.p2':
    'The name pixel-desk comes from my desk: two KEYPOINT halves flanking a Ploopy Adept trackball modded to ZMK over BLE. I like the directness and grain of pixel art, so the whole site follows that style: low resolution, hard borders and pastel clashes.',
  'about.p3':
    'Built with Waku (React) and deployed on GitHub Pages. The 3D exploded views are modeled in Blender and rendered with Three.js; comments live in GitHub Discussions via giscus.',
  'about.gearTitle': 'On my desk',
  'about.gear':
    'KEYPOINT split keyboard · Ploopy Adept trackball · MacBook · a pile of dotfiles in progress',
  'about.linksTitle': 'Find me',
  'about.contact': 'GitHub',
  'about.placeholderNote':
    'Bio and avatar are initial placeholders; edit src/config/site.ts to change them.',
  'footer.built': 'Built with Waku + React + Three.js',
  'footer.source': 'Source',
  'footer.rss': 'RSS',
  'footer.rights': 'All rights reserved',
  'footer.pixel': 'PIXEL STYLE · HANDMADE',
  'notFound.title': '404 · Page not found',
  'notFound.desc': 'This address does not exist. Maybe a wrong key was pressed.',
  'notFound.back': 'Back home',
};

const dictionaries: Record<Locale, Record<MessageKey, string>> = { zh, en };

export function getMessages(locale: Locale): Record<MessageKey, string> {
  return dictionaries[locale];
}

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

/** Prefix a route path with the locale segment. `path` is locale-relative, leading slash optional. */
export function localizedPath(locale: Locale, path: string): string {
  const clean = path.replace(/^\/+/, '');
  if (locale === 'zh') return clean ? `/${clean}` : '/';
  return clean ? `/en/${clean}` : '/en';
}

/** Convert a locale-prefixed pathname to the other locale's pathname shape. */
export function switchLocalePath(currentPath: string, target: Locale): string {
  const withoutBase = currentPath.replace(/^\/pixel-desk(?=\/|$)/, '') || '/';
  const stripped = withoutBase.replace(/^\/en(?=\/|$)/, '') || '/';
  return localizedPath(target, stripped);
}
