/**
 * 风光资源评估数据
 * @source 可研第 2 章
 */

/** 5 个测风塔实测（120 m 高度） · @source §2.4.2 */
export const windMasts = [
  {
    id: 'MT-01',
    location: 'K3 北辛堡北山脊',
    elevationM: 720,
    annualWindSpeed: 6.4,
    powerDensityWm2: 280,
    annualHours: 2_580,
    primaryDirection: '西北',
    turbulence: 0.13,
  },
  {
    id: 'MT-02',
    location: 'K15 洋河南岸山脊',
    elevationM: 980,
    annualWindSpeed: 7.2,
    powerDensityWm2: 410,
    annualHours: 2_920,
    primaryDirection: '西北',
    turbulence: 0.14,
  },
  {
    id: 'MT-03',
    location: 'K25 特长隧道顶部山脊',
    elevationM: 1_150,
    annualWindSpeed: 7.8,
    powerDensityWm2: 510,
    annualHours: 3_150,
    primaryDirection: '西北',
    turbulence: 0.15,
  },
  {
    id: 'MT-04',
    location: 'K42 中山顶部',
    elevationM: 1_020,
    annualWindSpeed: 7.1,
    powerDensityWm2: 395,
    annualHours: 2_880,
    primaryDirection: '西北',
    turbulence: 0.13,
  },
  {
    id: 'MT-05',
    location: 'K52 下花园丘陵',
    elevationM: 720,
    annualWindSpeed: 6.5,
    powerDensityWm2: 295,
    annualHours: 2_640,
    primaryDirection: '西北',
    turbulence: 0.12,
  },
] as const;

export const windWeightedAverage = {
  annualWindSpeed: 7.0,
  powerDensityWm2: 378,
  annualHours: 2_830,
  resourceClass: '国家风资源一类区',
  standard: 'GB/T 18710-2002',
};

/** 3 个辐照测光站 · @source §2.5.2 */
export const solarStations = [
  { id: 'RAD-01', location: 'K0 北辛堡', annualGHI: 1_560, diffuse: 580, direct: 980, ratio: 0.63 },
  { id: 'RAD-02', location: 'K28 服务区', annualGHI: 1_605, diffuse: 595, direct: 1_010, ratio: 0.63 },
  { id: 'RAD-03', location: 'K58 治超站', annualGHI: 1_580, diffuse: 588, direct: 992, ratio: 0.63 },
] as const;

export const solarWeightedAverage = {
  annualGHI: 1_582,
  diffuse: 588,
  direct: 994,
  ratio: 0.63,
  resourceClass: '国家太阳能资源 II/III 类交界',
  standard: 'GB/T 31156-2014',
};

/** 6 段微地形分段 · @source §2.3 */
export const corridorSegments = [
  {
    id: 'S1',
    pile: 'K0—K10',
    lengthKm: 10.0,
    terrain: '北辛堡盆地→低山',
    bridgeRatio: 15,
    tunnelRatio: 5,
    eco: '农田为主',
    windRating: 2,
    solarRating: 4,
    subgradeKm: 8.0,
    bridgeKm: 1.5,
    tunnelKm: 0.5,
  },
  {
    id: 'S2',
    pile: 'K10—K22',
    lengthKm: 12.0,
    terrain: '中低山，含 1 特大桥',
    bridgeRatio: 30,
    tunnelRatio: 15,
    eco: '黄土窑水源地 K10—K12 避让',
    windRating: 3,
    solarRating: 3,
    subgradeKm: 6.6,
    bridgeKm: 3.6,
    tunnelKm: 1.8,
  },
  {
    id: 'S3',
    pile: 'K22—K33',
    lengthKm: 11.0,
    terrain: '主山岭，含 8.4 公里特长隧道',
    bridgeRatio: 5,
    tunnelRatio: 80,
    eco: '一般',
    windRating: 4,
    solarRating: 2,
    subgradeKm: 1.65,
    bridgeKm: 0.55,
    tunnelKm: 8.8,
  },
  {
    id: 'S4',
    pile: 'K33—K42',
    lengthKm: 9.0,
    terrain: '中山，3 短隧道+5 大桥',
    bridgeRatio: 25,
    tunnelRatio: 30,
    eco: '一般',
    windRating: 3,
    solarRating: 3,
    subgradeKm: 4.05,
    bridgeKm: 2.25,
    tunnelKm: 2.7,
  },
  {
    id: 'S5',
    pile: 'K42—K52',
    lengthKm: 10.0,
    terrain: '重丘，山间台地',
    bridgeRatio: 15,
    tunnelRatio: 10,
    eco: '一般',
    windRating: 2,
    solarRating: 4,
    subgradeKm: 7.5,
    bridgeKm: 1.5,
    tunnelKm: 1.0,
  },
  {
    id: 'S6',
    pile: 'K52—K60.777',
    lengthKm: 8.777,
    terrain: '下花园丘陵',
    bridgeRatio: 20,
    tunnelRatio: 5,
    eco: '一般',
    windRating: 2,
    solarRating: 3,
    subgradeKm: 6.10,
    bridgeKm: 1.76,
    tunnelKm: 0.44,
  },
] as const;

/** 飞地风电场（10 块）· @source §2.4.5 */
export const enclaveWindFarms = [
  { id: 'WF-01', segment: 'S1', capacityMW: 10, annualHours: 2_580, turbineType: 'vertical' },
  { id: 'WF-02', segment: 'S1', capacityMW: 5, annualHours: 2_580, turbineType: 'horizontal' },
  { id: 'WF-03', segment: 'S2', capacityMW: 15, annualHours: 2_920, turbineType: 'vertical' },
  { id: 'WF-04', segment: 'S2', capacityMW: 5, annualHours: 2_920, turbineType: 'horizontal' },
  { id: 'WF-05', segment: 'S3', capacityMW: 20, annualHours: 3_150, turbineType: 'vertical' },
  { id: 'WF-06', segment: 'S4', capacityMW: 10, annualHours: 2_880, turbineType: 'vertical' },
  { id: 'WF-07', segment: 'S4', capacityMW: 5, annualHours: 2_880, turbineType: 'horizontal' },
  { id: 'WF-08', segment: 'S5', capacityMW: 10, annualHours: 2_640, turbineType: 'vertical' },
  { id: 'WF-09', segment: 'S5', capacityMW: 5, annualHours: 2_640, turbineType: 'horizontal' },
  { id: 'WF-10', segment: 'S6', capacityMW: 15, annualHours: 2_640, turbineType: 'vertical' },
] as const;

/** 光伏综合发电小时（按系统场景） · @source §2.5.4 */
export const solarHoursByScene = [
  { scene: '路基边坡固定', tilt: '22—28°', pr: 82, hours: 1_540 },
  { scene: '服务区屋顶', tilt: '25°', pr: 84, hours: 1_580 },
  { scene: '服务区车棚', tilt: '5°（防眩）', pr: 78, hours: 1_420 },
  { scene: '收费站/管理所屋顶', tilt: '25°', pr: 84, hours: 1_580 },
  { scene: '隧道洞口段', tilt: '15—25°', pr: 80, hours: 1_460 },
  { scene: '智慧灯杆光伏', tilt: '30°', pr: 75, hours: 1_400 },
  { scene: '加权平均', tilt: '—', pr: 82, hours: 1_560 },
] as const;

/** 净可用面积 · @source §2.6.3 */
export const usableLand = {
  totalSqkm: 4.9,
  totalMu: 7_300,
  breakdown: [
    { type: '路基相关空间', area: '683,493 m² (≈ 1,025 亩)', usage: '路基边坡光伏、桥下、洞口段、管廊顶' },
    { type: '飞地光伏场地', area: '2,300,000 m² (≈ 3,450 亩)', usage: '光伏飞地集中场' },
    { type: '路衍设施屋顶/车棚', area: '80,000 m²', usage: 'BIPV' },
    { type: '飞地风电场地', area: '1,840,000 m² (≈ 2,760 亩)', usage: '风机基础 + 道路' },
  ],
} as const;

/** 灾害风险评估 · @source §2.8 */
export const naturalHazards = [
  { hazard: '山洪', probability: '中', impact: '局部冲毁基础', mitigation: '50 年一遇防洪标准 + 排水设计' },
  { hazard: '滑坡', probability: '中', impact: '边坡光伏滑移', mitigation: '锚杆基础 + 边坡监测' },
  { hazard: '雷击', probability: '高（35 d/a）', impact: '设备损坏', mitigation: '综合接地 + 浪涌保护' },
  { hazard: '沙尘暴', probability: '中', impact: '光伏表面积尘', mitigation: '自动清洗 + 季度人工清洗' },
  { hazard: '大雪', probability: '中', impact: '光伏覆雪', mitigation: '自动收藏 + 融雪设计' },
  { hazard: '鸟撞', probability: '中（迁徙季）', impact: '风机停机', mitigation: '鸟类保护系统 + 季节限制' },
  { hazard: '地震', probability: '中（0.20 g）', impact: '风机倾覆', mitigation: '8 度抗震设计' },
] as const;
