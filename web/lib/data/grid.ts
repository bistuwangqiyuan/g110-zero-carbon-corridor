/**
 * 接入与消纳数据
 * @source 可研第 4 章
 */

/** 怀来 / 下花园电网现状 · @source §4.1.2 */
export const regionalSubstations = [
  { name: '110 kV 沙城变', voltage: '110/35 kV', capacity: '3×40 MVA', distance: '距 K3 约 8 km', loading: '65%', available: '1 个 110 kV 出线可用' },
  { name: '110 kV 桑园变', voltage: '110/35 kV', capacity: '2×40 MVA', distance: '距 K48 约 6 km', loading: '62%', available: '1 个 110 kV 出线可用' },
  { name: '220 kV 怀来变', voltage: '220/110 kV', capacity: '2×180 MVA', distance: '距 K0 约 25 km', loading: '70%', available: '长期预留' },
  { name: '220 kV 怀来东变（规划）', voltage: '220/110 kV', capacity: '2×180 MVA', distance: '距 K12 约 12 km', loading: '待建（2027 投运）', available: '远期接入备用' },
  { name: '500 kV 张南站', voltage: '500/220 kV', capacity: '3×750 MVA', distance: '距 K0 约 60 km', loading: '58%', available: '—' },
] as const;

/** 接入容量分配 · @source §4.2.3 */
export const gridConnectionCapacity = [
  {
    station: '1# K3',
    solar: 40,
    wind: 50,
    storage: '9 / 18',
    total: 99,
    transformer: '110 kV/35 kV 1×100 MVA + 备用',
  },
  {
    station: '2# K48',
    solar: 40,
    wind: 50,
    storage: '9 / 18',
    total: 99,
    transformer: '110 kV/35 kV 1×100 MVA + 备用',
  },
] as const;

/** 5 层消纳路径 · @source §4.4.1 */
export interface ConsumptionPath {
  readonly id: string;
  readonly label: string;
  readonly category: '公路自用' | '现货市场' | '绿电长协' | '充换电服务';
  /** 占比 % */
  readonly share: number;
  /** 电量 MWh/年 */
  readonly volumeMWh: number;
  /** 单价 元/kWh */
  readonly priceYuanPerKWh: number;
  /** 收入 万元/年 */
  readonly revenueWan: number;
  readonly note: string;
  readonly color: string;
}

export const consumptionPaths: readonly ConsumptionPath[] = [
  {
    id: 'L1',
    label: '公路自用替代',
    category: '公路自用',
    share: 8.1,
    volumeMWh: 31_500,
    priceYuanPerKWh: 0.735,
    revenueWan: 2_315,
    note: '给 G110 项目公司 · 隧道+服务区+收费站+管理所+治超站+灯杆',
    color: '#F5C342',
  },
  {
    id: 'L2',
    label: '现货市场上网（一期）',
    category: '现货市场',
    share: 31.9,
    volumeMWh: 124_000,
    priceYuanPerKWh: 0.35,
    revenueWan: 4_340,
    note: '北京电力交易中心',
    color: '#7A8896',
  },
  {
    id: 'L3',
    label: '绿电长协',
    category: '绿电长协',
    share: 25.0,
    volumeMWh: 97_152,
    priceYuanPerKWh: 0.38,
    revenueWan: 3_692,
    note: '怀来大数据基地（秦淮、合盈、苹果）+ 下花园京东云',
    color: '#28C172',
  },
  {
    id: 'L4',
    label: '充换电服务',
    category: '充换电服务',
    share: 0.5,
    volumeMWh: 1_956,
    priceYuanPerKWh: 0.5,
    revenueWan: 98,
    note: '充电服务费',
    color: '#176B40',
  },
  {
    id: 'L5',
    label: '余电上网',
    category: '现货市场',
    share: 34.5,
    volumeMWh: 134_000,
    priceYuanPerKWh: 0.35,
    revenueWan: 4_690,
    note: '现货市场',
    color: '#506478',
  },
] as const;

export const consumptionTotals = {
  totalMWh: 388_608,
  weightedPrice: 0.388,
  totalRevenueWan: 15_135,
} as const;

/** 数据中心绿电长协客户 · @source §4.4.3 */
export const dcCustomers = [
  { customer: '怀来大数据基地（秦淮、合盈、苹果）', annualMWh: 60_000, priceYuanPerKWh: 0.38, term: '15 年' },
  { customer: '下花园京东云数据中心', annualMWh: 37_152, priceYuanPerKWh: 0.38, term: '15 年' },
] as const;

/** 公路自用替代详情 · @source §4.4.2 */
export const highwaySelfUse = [
  { point: '8.4 km 特长隧道照明+通风', loadMW: 2.0, annualMWh: 12_000 },
  { point: '7 座短隧道（共 6.84 km）', loadMW: 2.5, annualMWh: 12_000 },
  { point: '服务区运营', loadMW: 0.8, annualMWh: 3_500 },
  { point: '收费站运营', loadMW: 0.2, annualMWh: 800 },
  { point: '3 座管理所运营', loadMW: 0.5, annualMWh: 1_800 },
  { point: '2 座治超站运营', loadMW: 0.2, annualMWh: 700 },
  { point: '养护工区运营', loadMW: 0.1, annualMWh: 400 },
  { point: '智慧灯杆 200 杆', loadMW: 0.05, annualMWh: 200 },
] as const;

/** 短路与稳定性校核 · @source §4.3 */
export const stabilityChecks = [
  { point: '沙城变 110 kV', threePhaseScKa: 12.5, singlePhaseScKa: 11.8, breaker: '31.5 kA', pass: true },
  { point: '桑园变 110 kV', threePhaseScKa: 11.2, singlePhaseScKa: 10.6, breaker: '31.5 kA', pass: true },
  { point: '1# 站 35 kV 母线', threePhaseScKa: 8.5, singlePhaseScKa: 7.9, breaker: '25.0 kA', pass: true },
  { point: '2# 站 35 kV 母线', threePhaseScKa: 8.0, singlePhaseScKa: 7.4, breaker: '25.0 kA', pass: true },
] as const;

export const harmonics = [
  { metric: '总电压谐波 THD-V', limit: '≤ 4%', actual: '1.8%', pass: true },
  { metric: '总电流谐波 THD-I', limit: '≤ 5%', actual: '2.5%', pass: true },
  { metric: '接入点功率因数', limit: '≥ 0.95', actual: '0.97', pass: true },
  { metric: '无功补偿', limit: '风/光各装机 ≥ 30/40%', actual: 'SVG 30 Mvar × 2', pass: true },
] as const;
