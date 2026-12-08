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
    description: '漫画阅读器',
    type: 'Web',
  },
  {
    name: 'APRS PWA',
    url: 'https://nigh.github.io/aprs-pwa/',
    description: 'APRS 位置追踪',
    type: 'Web',
  },
  {
    name: '老黄历',
    url: 'https://laohuangli.tecnico.cc/',
    description: 'Ingress 老黄历算命机器人',
    sourceUrl: 'https://github.com/szres/ingress-laohuangli',
    type: 'Web',
  },
  {
    name: '算子（Calcuko）',
    url: 'https://nigh.github.io/calcuko/',
    description: '多行变量公式计算器',
    type: 'Web',
  },
  {
    name: 'SyncRateBench',
    downloadUrl: 'https://github.com/Nigh/SyncRateBench/releases',
    description: '人机反应、瞄准与追踪基准测试',
    type: 'Desktop',
  },
  {
    name: 'Show Me The Story',
    downloadUrl: 'https://github.com/Nigh/show-me-the-story/releases',
    description: '自托管 AI 小说创作工具',
    type: 'Desktop',
  },
  {
    name: 'AgentQuotaDock',
    downloadUrl: 'https://github.com/Nigh/AgentQuotaDock/releases',
    description: '将旧 Android 手机变成 AI 用量看板',
    type: 'Mobile',
  },
  {
    name: '沙漏',
    url: 'https://nigh.github.io/sandglass/',
    description: '可随手机倾斜交互的三维沙漏模拟',
    type: 'Web',
  },
  {
    name: '翼构方程',
    url: 'https://nigh.github.io/glider-3d/',
    description: '浏览器中的 3D 飞机设计与飞行挑战',
    type: 'Web',
  },
  {
    name: 'PV Producer Tool',
    url: 'https://nigh.github.io/PV-Producer-Tool/',
    description: '用于 PV/MAD 视频的动态排版与视觉特效工具',
    type: 'Web',
  },
  {
    name: 'Glyph Predict',
    url: 'https://szres.github.io/glyph-predict-pwa/',
    description: 'Glyph 预测',
    sourceUrl: 'https://github.com/szres/glyph-predict-pwa',
    type: 'Web',
  },
  {
    name: 'IFS Gacha',
    url: 'https://szres.github.io/ifs-gacha-system/',
    description: 'IFS 抽卡系统',
    sourceUrl: 'https://github.com/szres/ifs-gacha-system',
    type: 'Web',
  },
];

export default apps;
