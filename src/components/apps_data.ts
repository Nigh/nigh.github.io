export interface AppItem {
  name: string;
  description: string;
  type: 'Web' | 'Desktop' | 'Mobile';
  url?: string;
  downloadUrl?: string;
  sourceUrl?: string;
}

const apps: AppItem[] = [
  {
    name: 'Mangaga',
    url: 'https://nigh.github.io/mangaga/',
    description: '把漫画和插图排进可调整的网格，拖动换位，排好后导出 PNG。',
    type: 'Web',
  },
  {
    name: 'APRS PWA',
    url: 'https://nigh.github.io/aprs-pwa/',
    description: '在浏览器获取 GPS 位置，将位置或状态手动发送到 APRS 网络，也可以定时发送信标。',
    type: 'Web',
  },
  {
    name: '老黄历',
    url: 'https://laohuangli.tecnico.cc/',
    description: '查看 Ingress 主题的每日宜忌，看看今天适合做些什么。',
    sourceUrl: 'https://github.com/szres/ingress-laohuangli',
    type: 'Web',
  },
  {
    name: '算子（Calcuko）',
    url: 'https://nigh.github.io/calcuko/',
    description: '像写草稿一样分行输入公式。修改一个变量，引用它的结果会自动更新。',
    type: 'Web',
  },
  {
    name: 'SyncRateBench',
    downloadUrl: 'https://github.com/Nigh/SyncRateBench/releases',
    description: '测反应速度、瞄准和目标追踪，保存每次成绩，方便回看和比较。',
    type: 'Desktop',
  },
  {
    name: 'Show Me The Story',
    downloadUrl: 'https://github.com/Nigh/show-me-the-story/releases',
    description: '接入自己的 AI 模型服务，从人物设定和分批大纲开始，逐章写作、修改和导出。',
    type: 'Desktop',
  },
  {
    name: 'AgentQuotaDock',
    downloadUrl: 'https://github.com/Nigh/AgentQuotaDock/releases',
    description: '把闲置 Android 手机变成常亮看板，集中查看 Codex、Claude 等服务的用量和重置时间。',
    type: 'Mobile',
  },
  {
    name: '沙漏',
    url: 'https://nigh.github.io/sandglass-2d/',
    description: '拖动翻转二维沙漏，看细砂落下并重新堆积。手机上也可以倾斜或轻摇来控制。',
    type: 'Web',
  },
  {
    name: '翼构方程',
    url: 'https://nigh.github.io/glider-3d/',
    description: '在桌面浏览器设计一架飞机，试飞后再改，挑战滑翔距离或低空航线。',
    type: 'Web',
  },
  {
    name: 'PV Producer Tool',
    url: 'https://nigh.github.io/PV-Producer-Tool/',
    description: '给歌词和标题加上动态排版，叠加图像、视频和节拍动效，预览 PV 或 MAD 的画面。',
    type: 'Web',
  },
  {
    name: 'Glyph Predict',
    url: 'https://szres.github.io/glyph-predict-pwa/',
    description: '画出或点选已知的 Ingress Glyph，逐步筛出剩余序列。支持 Normal 和 Overclock。',
    sourceUrl: 'https://github.com/szres/glyph-predict-pwa',
    type: 'Web',
  },
  {
    name: 'IFS Gacha',
    url: 'https://szres.github.io/ifs-gacha-system/',
    description:
      '用活动合照和口令为 Ingress First Saturday 抽奖。相同输入能复现结果，方便现场核对。',
    sourceUrl: 'https://github.com/szres/ifs-gacha-system',
    type: 'Web',
  },
];

export default apps;
