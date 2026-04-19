/**
 * 数字孪生与智慧化平台
 * @source 可研第 7 章
 */

/** 4 层架构 · @source §7.1 */
export const architecture = [
  {
    id: 'L1',
    name: '感知层',
    description: '边端 SCADA + 智能传感器（光伏组件级 IV、风机 SCADA、储能 BMS、充电桩 EMS、灯杆传感、气象站、视频）',
    elements: ['10,000+ 测点', 'NB-IoT/4G/光纤', '工业以太网/Modbus/IEC 61850'],
  },
  {
    id: 'L2',
    name: '连接层',
    description: '5G 切片 + 光纤双备份 + 边缘节点（2 个）+ 安全隔离',
    elements: ['5G 边缘 MEC', '光纤双备份', 'OPC-UA 接入', 'IPSec 加密'],
  },
  {
    id: 'L3',
    name: '平台层',
    description: '基于华为/阿里云 IoT 平台 + 自研业务中台',
    elements: ['华为 IoTDA', '阿里云 IoT', '时序数据库 InfluxDB', '消息队列 Kafka'],
  },
  {
    id: 'L4',
    name: '应用层',
    description: '7 大业务模块 + 1 个数字孪生大屏',
    elements: ['运维'],
  },
] as const;

/** 7 大业务模块 · @source §7.2 */
export const modules = [
  {
    id: 'M1',
    name: '智能运维',
    icon: 'wrench',
    capability: '巡检无人机 + AI 缺陷识别 + 工单自动派发 + 备件智能管理',
    revenue: '运维成本节约 25%（年节约 ≈ 250 万元）',
  },
  {
    id: 'M2',
    name: '功率预测',
    icon: 'chart',
    capability: '基于 NWP + 历史数据，超短期 / 短期 / 中期预测，提交电网考核',
    revenue: '考核罚款减少 80%（年节约 ≈ 100 万元）+ 现货市场套利',
  },
  {
    id: 'M3',
    name: '消纳优化',
    icon: 'flow',
    capability: '5 路径动态优化（自用/现货/长协/充电/上网）',
    revenue: '加权电价提升 0.02 元/kWh（年增收 ≈ 780 万元）',
  },
  {
    id: 'M4',
    name: '储能调度',
    icon: 'battery',
    capability: '5 大策略动态切换 + 一次/二次调频 + 现货套利',
    revenue: '储能调度收益 200—400 万元/年',
  },
  {
    id: 'M5',
    name: '碳资产管理',
    icon: 'leaf',
    capability: 'CCER 备案 + 国际 VCS/Gold Standard + 绿证 GEC 全自动签发',
    revenue: '碳资产 100—500 万元/年（取决于碳价）',
  },
  {
    id: 'M6',
    name: '现货+辅助服务',
    icon: 'pulse',
    capability: '北京电力交易中心现货报价 + 辅助服务（一次/二次调频、AGC、AVC）',
    revenue: '辅助服务收益 80—200 万元/年',
  },
  {
    id: 'M7',
    name: '联合品牌运营',
    icon: 'trophy',
    capability: 'G110 零碳走廊品牌运营 + 数据可视化大屏 + 公众碳普惠 H5',
    revenue: '品牌价值 + 政府碳基金合作',
  },
] as const;

/**
 * 5 层收益结构（基准 17,678 万 · 不含 CCER） · @source §7.3.1—§7.3.6
 *
 * 校核：2,315 + 9,030 + 5,635 + 98 + 600 = 17,678 万 = 基准年综合收入；
 * 极限工况（含 CCER 852 万 / 风资源上行）= 18,530 万。
 */
export interface RevenueLayer {
  layer: number;
  name: string;
  amountWan: number;
  share: number;
  color: string;
  source: string;
}

export const revenueLayers: readonly RevenueLayer[] = [
  {
    layer: 1,
    name: 'L1 公路自发自用替代',
    amountWan: 2_315,
    share: 13.1,
    color: '#F5C342',
    source: 'G110 项目公司 · 0.735 元/kWh × 31,500 MWh',
  },
  {
    layer: 2,
    name: 'L2 现货市场上网 + 调频',
    amountWan: 9_030,
    share: 51.1,
    color: '#4FB3CC',
    source: '北京电力交易中心 · 0.350 元/kWh × 258,000 MWh',
  },
  {
    layer: 3,
    name: 'L3 绿电长协 + 绿证（不含 CCER）',
    amountWan: 5_635,
    share: 31.9,
    color: '#21A865',
    source: '怀来 + 下花园数据中心 + 国际买家 · 长协 4,178 + 绿证 1,943 − 重叠校正',
  },
  {
    layer: 4,
    name: 'L4 充换电服务费',
    amountWan: 98,
    share: 0.6,
    color: '#28C172',
    source: '5 站 × 1,956 MWh × 0.50 元/kWh',
  },
  {
    layer: 5,
    name: 'L5 智慧灯杆服务（5G/广告/V2G/数据）',
    amountWan: 600,
    share: 3.4,
    color: '#8E5BD8',
    source: '塔位 40 + C-V2X 80 + 广告 240 + V2G 24 + 数据 10 + 应急 30 + 节能 100 + 其他 76',
  },
] as const;

/** 极限情景（含 CCER）追加：18,530 万；CCER 单列以便条件性披露 · @source §7.3.4 / §9.4.2 */
export const revenueLayersExtremeAddOns = [
  { layer: 3, name: 'CCER（极限工况）', amountWan: 852, share: 4.6, color: '#E89A2C', source: '28.4 万吨 × 30 元/吨' },
] as const;

/** 数字孪生大屏 KPI 实时指标 · @source §7.4 */
export const dashboardKPIs = [
  { kpi: '当日发电量', unit: 'MWh', baseline: 1_110 },
  { kpi: '当日 CO₂ 减排', unit: '吨', baseline: 778 },
  { kpi: '当日上网/自用比', unit: '—', baseline: '60% / 40%' },
  { kpi: '在线设备数', unit: '台', baseline: 1_200 },
  { kpi: '当日碳收益', unit: '元', baseline: 38_900 },
  { kpi: '当日 5G 流量', unit: 'GB', baseline: 4_200 },
  { kpi: '当日充电次数', unit: '次', baseline: 220 },
  { kpi: '储能 SOC', unit: '%', baseline: 65 },
] as const;
