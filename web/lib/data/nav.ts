/**
 * 全站导航结构（与 IA 一致）
 */

export interface NavItem {
  readonly label: string;
  readonly href: string;
  readonly description?: string;
  readonly children?: readonly NavItem[];
}

export const navigation: readonly NavItem[] = [
  {
    label: '项目门户',
    href: '/overview/',
    description: '战略定位 · 核心数字 · 子系统 · 财务',
  },
  {
    label: '关于项目',
    href: '/about/',
    description: '战略定位 · 核心数字 · 走廊全景',
    children: [
      { label: '项目概况', href: '/about/', description: '战略定位 · 核心数字 · 区位' },
      { label: '走廊地图', href: '/corridor/', description: '60.777 km 6 段微地形' },
      { label: '项目里程碑', href: '/timeline/', description: '13 节点 + 25 年特许期' },
    ],
  },
  {
    label: '工程方案',
    href: '/scheme/',
    description: '6 大子系统 + 12 子工程',
    children: [
      { label: '总览', href: '/scheme/', description: '12 子工程' },
      { label: '路衍式光伏', href: '/scheme/solar/', description: '80 MWp · 4 子项' },
      { label: '双轴混合风电', href: '/scheme/wind/', description: '100 MW · 垂直+水平' },
      { label: '构网型储能', href: '/scheme/storage/', description: '18 MW / 36 MWh' },
      { label: '充换电网络', href: '/scheme/charging/', description: '5 站 · 5 MW' },
      { label: '智慧灯杆', href: '/scheme/lighting/', description: '200 杆 · 5G+V2X' },
      { label: '升压并网', href: '/scheme/grid-tie/', description: '110 kV × 2 座' },
    ],
  },
  {
    label: '资源与电网',
    href: '/resources/',
    description: '风光资源 + 接入消纳',
    children: [
      { label: '资源评估', href: '/resources/', description: '5 测风塔 + 3 辐照站' },
      { label: '接入与消纳', href: '/grid/', description: '5 层消纳路径' },
    ],
  },
  {
    label: '投资与财务',
    href: '/economics/',
    description: '三档情景 · 敏感性 · 0.8 年专章',
  },
  {
    label: 'G110 协同',
    href: '/synergy/',
    description: '13 项协议 · 3.4-5.0 亿协同价值',
  },
  {
    label: '数字孪生',
    href: '/digital-twin/',
    description: '4 层架构 · 5 层收益',
  },
  {
    label: '环境与社会',
    href: '/esg/',
    description: 'ESG AA · UN SDG · 减排 710 万吨',
  },
  {
    label: '风险管控',
    href: '/risk/',
    description: '24 项风险矩阵',
  },
  {
    label: '投资者关系',
    href: '/investors/',
    description: '下载中心 · 联系',
  },
] as const;

export const footerNav = {
  project: {
    title: '项目',
    items: [
      { label: '指挥大屏', href: '/' },
      { label: '项目门户', href: '/overview/' },
      { label: '项目概况', href: '/about/' },
      { label: '走廊地图', href: '/corridor/' },
      { label: '项目里程碑', href: '/timeline/' },
      { label: '工程方案', href: '/scheme/' },
    ],
  },
  finance: {
    title: '投资与财务',
    items: [
      { label: '三档情景', href: '/economics/' },
      { label: '0.8 年专章', href: '/economics/#payback-08y' },
      { label: '投资者关系', href: '/investors/' },
      { label: '下载中心', href: '/investors/#downloads' },
    ],
  },
  ecosystem: {
    title: '生态',
    items: [
      { label: 'G110 协同', href: '/synergy/' },
      { label: '数字孪生', href: '/digital-twin/' },
      { label: '环境与社会 ESG', href: '/esg/' },
      { label: '风险管控', href: '/risk/' },
    ],
  },
  contact: {
    title: '联系',
    items: [
      { label: '联系我们', href: '/contact/' },
      { label: 'investor@g110-corridor.cn', href: 'mailto:investor@g110-corridor.cn' },
      { label: '河北 · 张家口 · 怀来', href: '#' },
    ],
  },
} as const;
