/**
 * 投资 / 财务 / 三档情景 / 敏感性 / 现金流 / 0.8 年专章
 *
 * 完全独立测算，不引用 G110 特许经营方案的财务模型。
 * @source 可研第 8、9 章
 */

export interface ScenarioFinancials {
  readonly id: 'baseline' | 'aggressive' | 'extreme';
  readonly label: string;
  readonly tagline: string;
  /** 动态总投资（万元） */
  readonly investment: number;
  /** 年综合收入（万元/年） */
  readonly revenue: number;
  /** 年总成本（万元/年） */
  readonly cost: number;
  /** 年税前利润（万元/年） */
  readonly preTaxProfit: number;
  /** 项目税后 IRR（%） */
  readonly projectIRR: number;
  /** 资本金 IRR（%） */
  readonly equityIRR: number;
  /** 全项目动态回收期（年） */
  readonly paybackYears: number;
  /** 综合 LCOE（元/kWh） */
  readonly lcoe: number;
  /** 25 年累计 NPV @ 8%（万元） */
  readonly npv25y8pct: number;
  /** 25 年累计净利润（万元） */
  readonly cumulativeProfit25y: number;
  /** 偿债备付率最低值 */
  readonly minDSCR: number;
  /** 公开披露策略 */
  readonly disclosurePolicy: string;
  readonly source: string;
}

/** 三档情景对比 · @source §9.4.2 / §0.5.2 */
export const scenarios: readonly ScenarioFinancials[] = [
  {
    id: 'baseline',
    label: '基准情景',
    tagline: '对外披露口径 · 监管/银行/评级',
    investment: 71_099,
    revenue: 17_678,
    cost: 10_500,
    preTaxProfit: 7_178,
    projectIRR: 9.8,
    equityIRR: 15.2,
    paybackYears: 6.1,
    lcoe: 0.21,
    npv25y8pct: 52_000,
    cumulativeProfit25y: 130_000,
    minDSCR: 1.42,
    disclosurePolicy: '对外披露主口径 · 不依赖 CCER / 公路自用替代承诺',
    source: '可研 §9.4.2 基准情景',
  },
  {
    id: 'aggressive',
    label: '激进情景',
    tagline: '业主内部努力目标',
    investment: 68_966,
    revenue: 19_500,
    cost: 10_200,
    preTaxProfit: 9_300,
    projectIRR: 12.5,
    equityIRR: 20.8,
    paybackYears: 5.1,
    lcoe: 0.18,
    npv25y8pct: 88_000,
    cumulativeProfit25y: 175_000,
    minDSCR: 1.85,
    disclosurePolicy: '业主内部努力目标 · 含部分公路自用替代 + 50% CCER',
    source: '可研 §9.4.2 激进情景',
  },
  {
    id: 'extreme',
    label: '极限情景',
    tagline: '0.8 年回收路径 · 业主决策清单',
    investment: 67_544,
    revenue: 21_200,
    cost: 9_950,
    preTaxProfit: 11_250,
    projectIRR: 15.4,
    equityIRR: 27.6,
    paybackYears: 4.3,
    lcoe: 0.16,
    npv25y8pct: 122_000,
    cumulativeProfit25y: 215_000,
    minDSCR: 2.35,
    disclosurePolicy: '业主内部决策清单 · 6 项前置条件同时成立时光伏单体回收 0.93 年',
    source: '可研 §9.4.2 极限情景 / §9.5',
  },
] as const;

/**
 * 投资构成（子系统口径） · @source §8.3.9
 *
 * 口径说明（与可研脚注一致）：
 * - 子系统汇总（含其他费用 + 预备费 + 建设期利息）= 76,496 万元（本表合计）；
 * - 项目动态投资定稿 = 71,099 万元（≈7.11 亿元，下游章节统一口径）。
 * - 差额来源：8.2.1 静态投资总表中"逆变器、电缆"等已分摊到光伏子系统下，
 *   8.3.9 子系统口径下重复体现，可研已在脚注中说明并以 71,099 万元 为最终对外口径。
 *
 * 本表 share 字段按 76,496 万元 的子系统口径计算（所有 share 之和≈100%），
 * 用于饼图、表格的"构成比例"展示；总投资金额仍以 71,099 万元 为准（见 unitInvestmentMetrics）。
 */
export const investmentBreakdown = [
  { id: 'pv', label: '光伏', amountWan: 20_213, share: 26.4, color: '#F5C342' },
  { id: 'wind', label: '风电', amountWan: 23_575, share: 30.8, color: '#4FB3CC' },
  { id: 'storage', label: '储能', amountWan: 6_680, share: 8.7, color: '#8E5BD8' },
  { id: 'charging', label: '充换电', amountWan: 450, share: 0.6, color: '#28C172' },
  { id: 'lamp', label: '智慧灯杆', amountWan: 960, share: 1.3, color: '#A6CFDB' },
  { id: 'grid', label: '升压并网', amountWan: 7_835, share: 10.2, color: '#7A8896' },
  { id: 'twin', label: '数字孪生', amountWan: 4_500, share: 5.9, color: '#E89A2C' },
  { id: 'other', label: '其他与共建', amountWan: 400, share: 0.5, color: '#506478' },
  { id: 'mgmt', label: '其他费用（管理/监理/设计/法律/用地/造林/培训）', amountWan: 6_170, share: 8.1, color: '#3B4C5E' },
  { id: 'reserve', label: '基本预备费 5%', amountWan: 3_184, share: 4.2, color: '#2A3947' },
  { id: 'interest', label: '建设期利息', amountWan: 2_529, share: 3.3, color: '#1B2832' },
] as const;

/** 子系统口径合计（万元），用于在 UI 中明确披露口径差异 · @source §8.3.9 脚注 */
export const investmentBreakdownTotalWan = 76_496;
/** 项目动态总投资（万元），下游章节统一口径 · @source §8.2 / §0.2 */
export const projectDynamicInvestmentWan = 71_099;

/** 资金筹措 · @source §8.4 */
export const financing = [
  { source: '项目资本金', shareLabel: '25%', amountWan: 17_775, term: '—', rate: '—' },
  {
    source: '国开行/农发行/兴业绿色信贷',
    shareLabel: '60%',
    amountWan: 42_659,
    term: '7 年（含 1.5 年宽限）',
    rate: '4.20%',
  },
  { source: '绿色债券（一期）', shareLabel: '10%', amountWan: 7_110, term: '5 年', rate: '3.80%' },
  { source: '设备厂家融资', shareLabel: '5%', amountWan: 3_555, term: '3 年', rate: '4.50%' },
] as const;

/** 资本金构成 · @source §8.4.2 */
export const equityComposition = [
  { holder: '业主集团母公司', share: 60, amountWan: 10_665 },
  { holder: '战略合作伙伴（产业资本）', share: 25, amountWan: 4_444 },
  { holder: '地方政府引导基金', share: 10, amountWan: 1_778 },
  { holder: '员工持股', share: 5, amountWan: 888 },
] as const;

/** 25 年现金流摘要（基准情景，单位：万元） · @source §8.8 / §9.6.2 */
export interface CashflowYear {
  year: number;
  capex: number;
  revenue: number;
  cost: number;
  preTaxProfit: number;
  netProfit: number;
  operatingCF: number;
  dscr?: number;
}

export const cashflow25y: readonly CashflowYear[] = [
  { year: 2026, capex: -11_000, revenue: 0, cost: 0, preTaxProfit: 0, netProfit: 0, operatingCF: 0 },
  { year: 2027, capex: -42_110, revenue: 0, cost: 0, preTaxProfit: 0, netProfit: 0, operatingCF: 0 },
  { year: 2028, capex: -17_989, revenue: 4_500, cost: 2_000, preTaxProfit: 2_500, netProfit: 2_500, operatingCF: 5_124 },
  { year: 2029, capex: 0, revenue: 17_678, cost: 10_500, preTaxProfit: 7_178, netProfit: 7_178, operatingCF: 9_802, dscr: 1.62 },
  { year: 2030, capex: 0, revenue: 17_800, cost: 10_300, preTaxProfit: 7_500, netProfit: 7_500, operatingCF: 10_124, dscr: 1.72 },
  { year: 2031, capex: 0, revenue: 17_950, cost: 10_200, preTaxProfit: 7_750, netProfit: 7_750, operatingCF: 10_374, dscr: 1.82 },
  { year: 2032, capex: 0, revenue: 18_100, cost: 10_150, preTaxProfit: 7_950, netProfit: 5_963, operatingCF: 8_587, dscr: 1.55 },
  { year: 2033, capex: 0, revenue: 18_250, cost: 10_100, preTaxProfit: 8_150, netProfit: 6_113, operatingCF: 8_737, dscr: 1.64 },
  { year: 2034, capex: 0, revenue: 18_400, cost: 10_050, preTaxProfit: 8_350, netProfit: 6_263, operatingCF: 8_887, dscr: 1.72 },
  { year: 2035, capex: 0, revenue: 18_550, cost: 10_000, preTaxProfit: 8_550, netProfit: 6_413, operatingCF: 9_037, dscr: 1.81 },
  { year: 2036, capex: 0, revenue: 18_700, cost: 9_950, preTaxProfit: 8_750, netProfit: 6_563, operatingCF: 9_187 },
  { year: 2040, capex: 0, revenue: 18_900, cost: 9_950, preTaxProfit: 8_950, netProfit: 6_713, operatingCF: 8_737 },
  { year: 2045, capex: 0, revenue: 18_500, cost: 10_100, preTaxProfit: 8_400, netProfit: 6_300, operatingCF: 8_300 },
  { year: 2050, capex: 0, revenue: 18_700, cost: 10_300, preTaxProfit: 8_400, netProfit: 6_300, operatingCF: 8_300 },
  { year: 2053, capex: 0, revenue: 18_600, cost: 10_400, preTaxProfit: 8_200, netProfit: 6_150, operatingCF: 8_150 },
] as const;

/** 单因素敏感性（基准情景，输出 IRR % 与 回收期 年） · @source §9.7.1 */
export const sensitivity = {
  factors: [
    { name: '上网电价', irrSpan: [7.6, 11.9] as const, paybackSpan: [7.8, 5.0] as const, elasticity: 1.18 },
    { name: '利用小时数', irrSpan: [7.5, 12.0] as const, paybackSpan: [7.9, 5.0] as const, elasticity: 1.18 },
    { name: '动态投资', irrSpan: [11.4, 8.3] as const, paybackSpan: [5.4, 7.0] as const, elasticity: -0.86 },
    { name: '运营成本', irrSpan: [10.2, 9.4] as const, paybackSpan: [5.9, 6.4] as const, elasticity: -0.20 },
  ] as const,
  /** 临界点（IRR=8%）安全边际 · @source §9.7.3 */
  criticalPoints: [
    { factor: '上网电价', threshold: '0.342 元/kWh', margin: '-11.8%' },
    { factor: '综合利用小时', threshold: '1,853 h', margin: '-8.5%' },
    { factor: '动态投资', threshold: '75,200 万元', margin: '+5.7%' },
    { factor: '综合 EPC', threshold: '4.50 元/瓦', margin: '+25%' },
  ] as const,
} as const;

/** 国际/国内对标（基准 vs 极限） · @source §9.8 */
export const internationalBenchmark = [
  { metric: '项目 IRR', international: '7—9%', china: '7—10%', baseline: '9.8%', extreme: '15.4%' },
  { metric: '资本金 IRR', international: '12—15%', china: '12—16%', baseline: '15.2%', extreme: '27.6%' },
  { metric: '动态回收期', international: '7—10 年', china: '7—9 年', baseline: '6.1 年', extreme: '4.3 年' },
  { metric: '光伏 LCOE（元/kWh）', international: '0.30', china: '0.25', baseline: '0.16', extreme: '0.13' },
  { metric: '风电 LCOE（元/kWh）', international: '0.32', china: '0.30', baseline: '0.25', extreme: '0.22' },
  { metric: '综合 LCOE（元/kWh）', international: '0.31', china: '0.27', baseline: '0.21', extreme: '0.16' },
] as const;

/** 0.8 年回收专章 — 6 项前置条件 · @source §9.5.4 */
export const payback08yPreconditions = [
  {
    id: 'C1',
    condition: '综合 EPC ≤ 1.15 元/瓦',
    path: '自产组件 0.50 元/瓦 + 路基边坡极简 BOS 0.65 元/瓦 + 不计单体征地（已含在 G110）',
    risk: '组件良率、BIPV 定制溢价',
    controllability: '高',
  },
  {
    id: 'C2',
    condition: '自用电量 ≥ 70%',
    path: '与 G110 项目公司 签自用替代协议，35 kV 集电直接接入隧道、收费站、管理所微电网',
    risk: '协议谈判、G110 用电波动',
    controllability: '中',
  },
  {
    id: 'C3',
    condition: '替代电价 ≥ 1.05 元/kWh',
    path: '张家口工商业目录电价峰平加权（尖峰 1.36、高峰 1.10、平段 0.78、低谷 0.40）',
    risk: '电价政策可能下调',
    controllability: '低',
  },
  {
    id: 'C4',
    condition: '综合发电小时 ≥ 1,560 h',
    path: '倾角 22—28° 顺坡 + 朝南 + BIPV 优化',
    risk: '资源年际波动 ±5%',
    controllability: '中',
  },
  {
    id: 'C5',
    condition: '享受三免三减半 + 即征即退 50%',
    path: '单独立项 + 申请新能源专项税优',
    risk: '政策预期变化',
    controllability: '中',
  },
  {
    id: 'C6',
    condition: '25 年线性衰减 ≤ 0.5%/年',
    path: '业主关联方提供 5 年质保银行保函 + 25 年衰减承诺',
    risk: '自产组件衰减超预期',
    controllability: '高',
  },
] as const;

/** 0.8 年回收 — 三档单体测算 · @source §9.5.3 */
export const payback08ySolarUnit = [
  {
    label: '基准',
    epcYuanPerW: 1.85,
    totalInvestmentWan: 14_800,
    annualHours: 1_420,
    selfUseShare: '30%',
    avgPriceYuanPerKwh: 0.5,
    annualRevenueWan: 5_680,
    annualOpexWan: 600,
    netCFWan: 5_080,
    staticPayback: 2.91,
    dynamicPayback8pct: 3.20,
    irr: 32,
  },
  {
    label: '激进',
    epcYuanPerW: 1.4,
    totalInvestmentWan: 11_200,
    annualHours: 1_500,
    selfUseShare: '50%',
    avgPriceYuanPerKwh: 0.72,
    annualRevenueWan: 8_640,
    annualOpexWan: 480,
    netCFWan: 8_160,
    staticPayback: 1.37,
    dynamicPayback8pct: 1.45,
    irr: 68,
  },
  {
    label: '极限',
    epcYuanPerW: 1.15,
    totalInvestmentWan: 9_200,
    annualHours: 1_560,
    selfUseShare: '70%',
    avgPriceYuanPerKwh: 0.86,
    annualRevenueWan: 10_733,
    annualOpexWan: 400,
    netCFWan: 10_333,
    staticPayback: 0.89,
    dynamicPayback8pct: 0.93,
    irr: 105,
  },
] as const;

/** 单位投资指标 · @source §8.2.3 */
export const unitInvestmentMetrics = [
  { label: '项目动态总投资', value: '7.11 亿元', detail: '71,099 万元' },
  { label: '总并网装机', value: '198 MW', detail: '光伏 80 + 风电 100 + 储能 18' },
  { label: '综合单位投资', value: '3.59 元/瓦', detail: '行业前 10%' },
  { label: '光伏单位投资', value: '2.53 元/瓦', detail: '含安装' },
  { label: '风电单位投资', value: '2.36 元/瓦', detail: '含基础与吊装' },
  { label: '储能单位投资', value: '1,856 元/kWh', detail: '系统级' },
] as const;
