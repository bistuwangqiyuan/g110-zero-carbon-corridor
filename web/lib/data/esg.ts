/**
 * 环境与社会效益（ESG）
 * @source 可研第 5 章 + 第 10 章
 */

/** 减排核心数据（年/全周期） · @source §10.5 */
export const emissionReduction = {
  annual: {
    co2: 284_000,        // 吨/年
    so2: 8_530,          // 吨/年
    nox: 8_530,          // 吨/年
    smoke: 2_580,        // 吨/年
    coal: 126_000,       // 吨标煤/年
    water: 1_620_000,    // 吨水/年
  },
  lifecycle25y: {
    co2: 7_100_000,      // 吨累计
    so2: 213_250,
    nox: 213_250,
    coal: 3_150_000,
    water: 40_500_000,
    /** 等效造林（公顷） */
    forestEquivalent: 4_700,
  },
  source: '可研 §10.5',
} as const;

/** ESG 三维评分（业主/银行/评级机构内部初评对标） · @source §0.4.4 */
export const esgScores = {
  rating: 'AA',
  sub: [
    { dimension: 'E (环境)', score: 92, key: ['年减排 CO₂ 28.4 万吨', '生态零损伤', '一类水保'] },
    { dimension: 'S (社会)', score: 88, key: ['7,200 人·年就业', '14 项社会效益', '京津冀绿电直供'] },
    { dimension: 'G (治理)', score: 90, key: ['独立财务边界', '14 项内部控制', '7 大风控机制', '全过程绿色金融'] },
  ],
  benchmark: 'IFC Performance Standards · UN PRI · GRI G4 · UN SDG',
} as const;

/** UN SDG 对应表 · @source §10.6 */
export const unSdgs = [
  { id: 7, name: '经济适用的清洁能源', tag: '198 MW 装机 + 0.21 元/kWh 普惠绿电' },
  { id: 8, name: '体面工作和经济增长', tag: '7,200 人·年就业 + 25 年长期收入' },
  { id: 9, name: '产业、创新和基础设施', tag: '"路衍式"行业首创 + 数字孪生 4 层架构' },
  { id: 11, name: '可持续城市和社区', tag: '"零碳走廊"品牌示范 + 智慧城市基础设施' },
  { id: 13, name: '气候行动', tag: '25 年累计减排 CO₂ 710 万吨' },
  { id: 15, name: '陆地生物', tag: '0 占用基本农田 / 自然保护区 / 永久基本草原' },
  { id: 17, name: '促进目标实现的伙伴关系', tag: 'G110 协同 + 政府引导基金 + 银行联合' },
] as const;

/** 14 项社会效益 · @source §10.7 */
export const socialBenefits = [
  '建设期就业 5,200 人·年',
  '运营期就业 35 人/年（25 年合计 875 人·年）',
  '间接就业 1,125 人·年',
  '怀来县 + 下花园区 25 年税收贡献 ≈ 0.85 亿元（增值税即征即退后）',
  '推动当地复合垂直轴风机产业集群（业主关联）',
  '推动当地光伏组件产业集群（业主关联）',
  '京津冀绿电外送 25 年累计 ≥ 12 亿千瓦时',
  '国家"交能融合"示范工程 → 行业知识产权与白皮书',
  '为怀来大数据基地（秦淮、合盈、苹果数据中心）提供绿电长协',
  '为下花园京东云数据中心提供绿电长协',
  'G110 高速沿线 5 站充换电服务 → 新能源车主便利',
  '智慧灯杆 + 5G + C-V2X → 提升交通安全与服务',
  '应急广播 + 紧急呼叫 → 提升公路应急能力',
  '碳普惠 H5 → 公众参与碳中和行动',
] as const;

/** 环保对标 · @source §5.x */
export const ecoCompliance = [
  { item: '永久基本农田占用', limit: '禁止', actual: '0', pass: true },
  { item: '生态保护红线占用', limit: '禁止', actual: '0', pass: true },
  { item: '自然保护区占用', limit: '禁止', actual: '0', pass: true },
  { item: '基本草原占用', limit: '禁止', actual: '0', pass: true },
  { item: '黄土窑水源地（K10—K12）', limit: '严格避让', actual: '设隔离带 + 不施工', pass: true },
  { item: '森林、湿地、河流（洋河）', limit: '不损害', actual: '桥跨洋河、保留原生植被', pass: true },
  { item: '土壤侵蚀模数', limit: '≤ 200 t/km²·a', actual: '120—180', pass: true },
  { item: '水土保持率', limit: '≥ 90%', actual: '≥ 95%', pass: true },
  { item: '噪声 @ 居民点', limit: '≤ 55 dB(A) 夜间', actual: '≤ 45 dB(A)', pass: true },
  { item: '电磁辐射 @ 居民点', limit: '≤ 4 kV/m', actual: '≤ 1.2 kV/m', pass: true },
  { item: '景观协调（隧道洞口、桥梁）', limit: '协调', actual: 'BIPV + 主题色', pass: true },
] as const;

/** 鸟类与生物多样性影响 · @source §5.x */
export const biodiversity = {
  migrationRoute: '怀来位于东亚-澳大利西亚迁徙线西线（雁鸭类、猛禽）',
  measures: [
    '风机布置避开主要迁徙通道（≥ 5 km 缓冲）',
    '鸟类雷达 + AI 识别系统（4 套）',
    '迁徙季节限速运行（10—11 月、3—4 月）',
    '叶片涂层（黑色叶尖）增强可见度',
    '夜间防鸟撞红色脉冲灯',
    '与中国野生动物保护协会签署监测合作协议',
  ],
  expectedBirdStrike: '≤ 0.5 只/MW·年（行业平均 1.5 只/MW·年）',
} as const;
