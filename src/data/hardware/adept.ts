export type Locale = 'zh' | 'en';

export interface LocalizedText {
  zh: string;
  en: string;
}

export interface HardwarePart {
  /** Matches the top-level node name inside the exported GLB. */
  id: string;
  group: string;
  label: LocalizedText;
  description: LocalizedText;
  /** Explosion vector in Three.js coordinates (x right, y up, z toward viewer). */
  explode: [number, number, number];
}

export interface HardwareGroup {
  id: string;
  label: LocalizedText;
  color: string;
}

export interface HardwareSpec {
  label: LocalizedText;
  value: LocalizedText;
}

export interface HardwareDevice {
  slug: 'adept' | 'keypoint';
  name: string;
  kicker: LocalizedText;
  tagline: LocalizedText;
  intro: LocalizedText[];
  palette: string[];
  model: {
    file: string;
    poster: string;
    camera: [number, number, number];
    target: [number, number, number];
    /** Extra rotation (radians) applied to the loaded assembly. */
    rotation?: [number, number, number];
    scale?: number;
  };
  groups: HardwareGroup[];
  parts: HardwarePart[];
  specs: HardwareSpec[];
  highlights: LocalizedText[];
  links: { label: LocalizedText; href: string }[];
  license: LocalizedText;
}

export const adept: HardwareDevice = {
  slug: 'adept',
  name: 'Ploopy Adept',
  kicker: { zh: '轨迹球 · ZMK BLE 改造', en: 'Trackball · ZMK BLE mod' },
  tagline: {
    zh: '一颗 44.45mm 台球，六个按键，和一条自己改出来的蓝牙链路。',
    en: 'A 44.45mm billiard ball, six buttons, and a Bluetooth link I modded myself.',
  },
  intro: [
    {
      zh: 'Adept 是 Ploopy 的开源轨迹球：3D 打印外壳、PMW-3360 传感器、RP2040 主控，原本走 QMK + USB。我把主控换成 3-pin 改造并刷上 ZMK，让它变成一只支持蓝牙、滚动层和 KeyBeacon 状态上报的无线轨迹球。',
      en: 'The Adept is Ploopy’s open-source trackball: a 3D-printed shell, a PMW-3360 sensor and an RP2040, originally running QMK over USB. I modded it to 3-pin BLE and flashed ZMK so it works wirelessly with a scroll layer and KeyBeacon status reporting.',
    },
    {
      zh: '下面这张爆炸图把每个零件按装配关系拉开：球、上盖、按键、微动、PCB、轴承和底壳。拖动滑杆或点左侧零件列表，可以看到每一层的细节；模型为像素化低模，比例参考了官方开源硬件资料与实拍。',
      en: 'The exploded view pulls every part apart along its assembly axis: ball, top shell, buttons, switches, PCB, bearings and bottom shell. Drag the slider or pick a part on the left. The model is a pixel-styled low-poly reconstruction based on the open hardware files and my own photos.',
    },
  ],
  palette: ['#25262a', '#3a3c42', '#8a8f99', '#b9b4a8', '#e4554d', '#a9d3df'],
  model: {
    file: 'models/adept.glb',
    poster: 'images/renders/adept-exploded.webp',
    camera: [15.5, 13, 20],
    target: [0, 3.9, 0],
  },
  groups: [
    { id: 'ball', label: { zh: '轨迹球', en: 'Trackball' }, color: '#25262a' },
    { id: 'shell', label: { zh: '外壳与按键', en: 'Shell & buttons' }, color: '#3a3c42' },
    { id: 'electronics', label: { zh: '电子部分', en: 'Electronics' }, color: '#4f8a7b' },
    { id: 'mechanics', label: { zh: '机械支撑', en: 'Mechanics' }, color: '#b9b4a8' },
  ],
  parts: [
    {
      id: 'ball',
      group: 'ball',
      label: { zh: '44.45mm 轨迹球', en: '44.45mm trackball' },
      description: {
        zh: '标准 1.75 英寸台球，坐在三颗 MR63ZZ 轴承上滚动，底部由 PMW-3360 传感器读取位移。',
        en: 'A standard 1.75-inch billiard ball rolling on three MR63ZZ bearings, tracked underneath by the PMW-3360 sensor.',
      },
      explode: [0, 5.6, 0],
    },
    {
      id: 'top_shell',
      group: 'shell',
      label: { zh: '上盖框架', en: 'Top shell frame' },
      description: {
        zh: '3D 打印上盖，中间为球窝开口；照片里刷成了带颗粒感的黑色。',
        en: '3D-printed top shell with the ball socket opening; mine has a textured black finish.',
      },
      explode: [0, 3.2, 0],
    },
    {
      id: 'buttons',
      group: 'shell',
      label: { zh: '六个按键', en: 'Six buttons' },
      description: {
        zh: '上排 4 键（0–3）+ 下排左右键（4、5）。键 3 点按是 Ctrl+PageDown，长按临时进入滚动层。',
        en: 'Four upper buttons (0–3) and two lower clicks (4, 5). Button 3 taps Ctrl+PageDown and holds for the temporary scroll layer.',
      },
      explode: [0, 4.5, 0.4],
    },
    {
      id: 'switches',
      group: 'electronics',
      label: { zh: '按键微动', en: 'Button switches' },
      description: {
        zh: '6 颗 Omron D2LS 微动，焊接在 PCB 上，由 ZMK 映射成鼠标键和层切换行为。',
        en: 'Six Omron D2LS switches soldered to the PCB and mapped by ZMK to mouse buttons and layer behaviors.',
      },
      explode: [0, 2.0, 0.2],
    },
    {
      id: 'pcb',
      group: 'electronics',
      label: { zh: 'PCB：传感器 + 主控', en: 'PCB: sensor + MCU' },
      description: {
        zh: '原版是 RP2040 + PMW-3360 + USB-C；我的改造把主控换成支持 BLE 的方案，并保留原厂传感器。',
        en: 'Stock board is RP2040 + PMW-3360 + USB-C; my mod swaps in a BLE-capable controller while keeping the original sensor.',
      },
      explode: [0, 0.4, -1.0],
    },
    {
      id: 'bearings',
      group: 'mechanics',
      label: { zh: '轴承与摩擦垫', en: 'Bearings & pads' },
      description: {
        zh: '三颗 MR63ZZ 轴承（3×6×2.5mm）托住球体，四个圆形摩擦垫防止球体打滑。',
        en: 'Three MR63ZZ bearings (3×6×2.5mm) carry the ball, with four circular friction pads keeping it steady.',
      },
      explode: [0, 0.5, 0],
    },
    {
      id: 'base',
      group: 'mechanics',
      label: { zh: '底壳', en: 'Bottom shell' },
      description: {
        zh: '3D 打印底壳，带四角脚垫。爆炸图里它留在最底层作为装配基准。',
        en: '3D-printed bottom shell with rubber feet. It stays at the bottom as the assembly reference.',
      },
      explode: [0, -1.6, 0],
    },
    {
      id: 'ble_mod',
      group: 'electronics',
      label: { zh: 'BLE 3-pin 改造', en: 'BLE 3-pin mod' },
      description: {
        zh: '从 USB 有线到 ZMK BLE 的关键改造：125Hz 回报率、1.0–3.0× 指针加速曲线、滚动层与 KeyBeacon 广播。',
        en: 'The key mod from wired USB to ZMK BLE: 125Hz report rate, 1.0–3.0× pointer acceleration, a scroll layer and KeyBeacon broadcasting.',
      },
      explode: [2.6, 0.8, -1.6],
    },
  ],
  specs: [
    {
      label: { zh: '传感器', en: 'Sensor' },
      value: { zh: 'PMW-3360 · 最高 12000 CPI', en: 'PMW-3360 · up to 12000 CPI' },
    },
    {
      label: { zh: '轨迹球', en: 'Ball' },
      value: { zh: '44.45mm（1.75 英寸）', en: '44.45mm (1.75")' },
    },
    {
      label: { zh: '固件', en: 'Firmware' },
      value: { zh: 'ZMK（BLE 3-pin 改造）', en: 'ZMK (BLE 3-pin mod)' },
    },
    { label: { zh: '回报率', en: 'Report rate' }, value: { zh: '125Hz', en: '125Hz' } },
    {
      label: { zh: '按键', en: 'Buttons' },
      value: { zh: '6 键 + 组合键', en: '6 buttons + combos' },
    },
    {
      label: { zh: '外壳', en: 'Shell' },
      value: { zh: '3D 打印 PLA，黑色颗粒质感', en: '3D-printed PLA, textured black' },
    },
  ],
  highlights: [
    {
      zh: '滚动层：长按键 3 + 移动球体，或按 2+3 锁定滚动',
      en: 'Scroll layer: hold button 3 + move the ball, or lock it with 2+3',
    },
    {
      zh: '加速曲线：1.0× 起步，快速甩动最高 3.0×',
      en: 'Acceleration curve: 1.0× base, up to 3.0× on fast flicks',
    },
    {
      zh: 'KeyBeacon：通过蓝牙把当前层、修饰键和电量发给桌面端',
      en: 'KeyBeacon: broadcasts active layer, modifiers and battery over BLE',
    },
  ],
  links: [
    {
      label: { zh: '我的 ZMK 配置', en: 'My ZMK config' },
      href: 'https://github.com/ChunyuPCY/zmk-config-adept',
    },
    {
      label: { zh: 'Ploopy 开源硬件', en: 'Ploopy open hardware' },
      href: 'https://github.com/ploopyco/adept-trackball',
    },
  ],
  license: {
    zh: '硬件设计来自 Ploopy（CERN-OHL-S-2.0）；本站 3D 模型为依据公开资料与实拍重新制作的像素化低模示意，非官方 CAD。',
    en: 'Hardware design by Ploopy (CERN-OHL-S-2.0). This pixel-styled low-poly model is a fan-made approximation based on public docs and my photos, not official CAD.',
  },
};

export const keypoint: HardwareDevice = {
  slug: 'keypoint',
  name: 'KEYPOINT',
  kicker: { zh: '分体键盘 · ZMK', en: 'Split keyboard · ZMK' },
  tagline: {
    zh: '两半键盘、两块记忆 LCD、旋钮、指点杆和触控板，全都塞进一套马卡龙键帽里。',
    en: 'Two halves, two memory LCDs, encoders, a TrackPoint and a trackpad, all dressed in pastel keycaps.',
  },
  intro: [
    {
      zh: 'KEYPOINT 是 ZitaoTech 做的分体人体工学键盘：每半 30 个 MX 轴、双旋钮、4 个迷你键、两块超低功耗记忆 LCD，右侧还有 TrackPoint、左侧有触控板。我的这套用 ZMK 固件，配了 QWERTY / LOWER / RAISE / MOUSE / RESERVE 五层。',
      en: 'KEYPOINT is ZitaoTech’s split ergonomic keyboard: 30 MX keys per half, two encoders, four mini keys, two ultra-low-power memory LCDs, a TrackPoint on the right and a trackpad on the left. Mine runs ZMK with five layers: QWERTY, LOWER, RAISE, MOUSE and RESERVE.',
    },
    {
      zh: '爆炸图拆开了键帽、轴体、上盖、PCB、电池与底壳，侧边模块里的 LCD、旋钮和迷你键单独分组。键帽配色来自实拍：奶油白打底，粉、蓝、薄荷、黄油和一颗正红做点缀。',
      en: 'The exploded view separates keycaps, switches, top case, PCB, battery and bottom case, with the side module (LCD, encoder, mini keys) grouped on its own. The palette comes from my photos: cream base with pink, blue, mint, butter and a pop of red.',
    },
  ],
  palette: ['#efe9da', '#f2b5c0', '#a9d3df', '#b8e2cf', '#e8cf9f', '#e4554d', '#25262a'],
  model: {
    file: 'models/keypoint.glb',
    poster: 'images/renders/keypoint-exploded.webp',
    camera: [16, 12.5, 21],
    target: [0, 2.5, 0],
  },
  groups: [
    { id: 'keycaps', label: { zh: '键帽', en: 'Keycaps' }, color: '#f2b5c0' },
    { id: 'switches', label: { zh: '轴体', en: 'Switches' }, color: '#e4554d' },
    { id: 'case', label: { zh: '外壳与模块', en: 'Case & modules' }, color: '#25262a' },
    { id: 'electronics', label: { zh: 'PCB 与电池', en: 'PCB & battery' }, color: '#4f8a7b' },
  ],
  parts: [
    {
      id: 'keycaps',
      group: 'keycaps',
      label: { zh: '马卡龙键帽', en: 'Pastel keycaps' },
      description: {
        zh: '奶油白为主，粉、蓝、薄荷、黄油撞色，配一颗红色键帽。实拍里还印着像素小图标。',
        en: 'Mostly cream with pink, blue, mint and butter accents plus one red key. My real keycaps also have little pixel icons printed on them.',
      },
      explode: [0, 5.2, 0],
    },
    {
      id: 'switches',
      group: 'switches',
      label: { zh: 'MX 轴体与热插拔座', en: 'MX switches & hot-swap sockets' },
      description: {
        zh: '每半 30 个 MX 轴，热插拔可换；ZMK 固件按列错位布局扫描。',
        en: '30 MX switches per half, hot-swappable; ZMK scans the column-staggered matrix.',
      },
      explode: [0, 3.5, 0],
    },
    {
      id: 'top_case',
      group: 'case',
      label: { zh: '上盖 / 定位板', en: 'Top case / plate' },
      description: {
        zh: '黑色阳极氧化铝外壳的视觉基调，桌面上看是哑光黑。',
        en: 'The matte black look of the anodized aluminium case.',
      },
      explode: [0, 2.0, 0],
    },
    {
      id: 'pcb',
      group: 'electronics',
      label: { zh: 'PCB 与主控', en: 'PCB & controller' },
      description: {
        zh: '每半一块主板，通过蓝牙与接收器（dongle）通信；左半负责触控板与整机逻辑。',
        en: 'One board per half talking to a dongle over BLE; the left half handles the trackpad and central logic.',
      },
      explode: [0, 0.7, 0],
    },
    {
      id: 'battery',
      group: 'electronics',
      label: { zh: '电池', en: 'Battery' },
      description: {
        zh: '每半一块 1000mAh 电池，官方标称最长约 400 小时续航，深度休眠 30 分钟自动触发。',
        en: 'A 1000mAh cell in each half; ZitaoTech rates battery life up to about 400 hours with deep sleep after 30 minutes.',
      },
      explode: [0, -0.4, 0],
    },
    {
      id: 'bottom_case',
      group: 'case',
      label: { zh: '底壳', en: 'Bottom case' },
      description: {
        zh: '带脚垫的底壳，左右各一；爆炸图里留在最底层作为装配基准。',
        en: 'Bottom case with feet, one per half, kept at the bottom as the assembly reference.',
      },
      explode: [0, -2.0, 0],
    },
    {
      id: 'modules',
      group: 'case',
      label: { zh: '侧边模块：LCD / 旋钮 / 迷你键', en: 'Side modules: LCD / encoder / mini keys' },
      description: {
        zh: '每半一块超低功耗记忆 LCD 显示电量、连接与层状态；下面是旋钮编码器和 4 个迷你键。',
        en: 'Each half has an ultra-low-power memory LCD for battery, connection and layer status, plus an encoder and four mini keys.',
      },
      explode: [0, 3.0, 1.6],
    },
  ],
  specs: [
    {
      label: { zh: '布局', en: 'Layout' },
      value: {
        zh: '分体 60 键 + 4 个迷你键 + 双旋钮',
        en: 'Split 60 keys + 4 mini keys + dual encoders',
      },
    },
    {
      label: { zh: '尺寸 / 重量', en: 'Size / weight' },
      value: {
        zh: '每半 140.5 × 124.3 × 31.6mm · 约 328g',
        en: '140.5 × 124.3 × 31.6mm per half · ~328g',
      },
    },
    {
      label: { zh: '屏幕', en: 'Display' },
      value: { zh: '双超低功耗记忆 LCD', en: 'Dual ultra-low-power memory LCDs' },
    },
    {
      label: { zh: '指点设备', en: 'Pointing' },
      value: { zh: '右 TrackPoint + 左触控板', en: 'Right TrackPoint + left trackpad' },
    },
    {
      label: { zh: '固件 / 图层', en: 'Firmware / layers' },
      value: {
        zh: 'ZMK · QWERTY / LOWER / RAISE / MOUSE / RESERVE',
        en: 'ZMK · QWERTY / LOWER / RAISE / MOUSE / RESERVE',
      },
    },
    {
      label: { zh: '续航', en: 'Battery life' },
      value: { zh: '2 × 1000mAh · 标称最长约 400h', en: '2 × 1000mAh · rated up to ~400h' },
    },
  ],
  highlights: [
    {
      zh: 'LOWER / RAISE 层负责数字、符号、F 区和方向键',
      en: 'LOWER / RAISE layers cover numbers, symbols, F-keys and arrows',
    },
    {
      zh: 'MOUSE 层：字母区可临时当鼠标键、滚轮和翻页',
      en: 'MOUSE layer: letter keys double as mouse clicks, wheel and page keys',
    },
    {
      zh: '双旋钮：音量、切歌、切换蓝牙设备、上下滚动',
      en: 'Dual encoders: volume, media, BLE profile switching and scrolling',
    },
  ],
  links: [
    {
      label: { zh: '我的 ZMK 配置', en: 'My ZMK config' },
      href: 'https://github.com/ChunyuPCY/zmk-config-KEYPOINT',
    },
    { label: { zh: 'ZitaoTech 官网', en: 'ZitaoTech site' }, href: 'https://zitao.tech/gallery' },
  ],
  license: {
    zh: 'KEYPOINT 硬件与固件资料来自 ZitaoTech；本站 3D 模型为依据公开资料与实拍重新制作的像素化低模示意，非官方 CAD。',
    en: 'KEYPOINT hardware and firmware materials are by ZitaoTech. This pixel-styled low-poly model is a fan-made approximation based on public docs and my photos, not official CAD.',
  },
};

export const devices: HardwareDevice[] = [adept, keypoint];

export function getDevice(slug: string): HardwareDevice | undefined {
  return devices.find((device) => device.slug === slug);
}
