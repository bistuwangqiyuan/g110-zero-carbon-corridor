/**
 * 6 大子系统详情
 * @source 可研第 3 章
 */

export interface Subsystem {
  readonly id: 'solar' | 'wind' | 'storage' | 'charging' | 'lighting' | 'grid-tie';
  readonly slug: string;
  readonly title: string;
  readonly subtitle: string;
  readonly capacity: string;
  readonly capex: string;
  readonly annualOutput?: string;
  readonly themeColor: string;
  readonly icon: string;
  readonly summary: string;
  readonly highlights: readonly string[];
  readonly source: string;
}

export const subsystems: readonly Subsystem[] = [
  {
    id: 'solar',
    slug: 'solar',
    title: '路衍式光伏',
    subtitle: '80 兆瓦（峰）· 4 子项分布',
    capacity: '80 MWp',
    capex: '20,213 万元',
    annualOutput: '124,800 MWh/年',
    themeColor: '#F5C342',
    icon: 'solar',
    summary:
      '依托 G110 国道路基边坡、桥下空间、隧道洞口、综合管廊顶、服务区/收费站/管理所屋顶+车棚以及 10 块小型飞地集中场，构成"路衍式"分布式光伏。组件采用业主自产 N 型 TOPCon 双玻双面（出厂价 0.50 元/瓦），路衍设施处采用 BIPV 一体化（防眩、防滑、彩色定制）。',
    highlights: [
      '路基相关 12.1 MWp（边坡+桥下+洞口+管廊顶）',
      '飞地光伏场 30 MWp（10 块小场）',
      '路衍设施 BIPV 20 MWp（屋顶+车棚）',
      '路衍光伏拓展 17.9 MWp（与 G110 联合开发）',
      'N 型 TOPCon 615 W · 转换效率 ≥ 22.8% · 25 年衰减 ≤ 12%',
      '抗风 9 级 / 抗冰雹 35 mm @ 27 m/s',
    ],
    source: '可研 §3.2',
  },
  {
    id: 'wind',
    slug: 'wind',
    title: '双轴混合风电',
    subtitle: '100 兆瓦 · 复合垂直轴 + 水平轴',
    capacity: '100 MW',
    capex: '23,575 万元',
    annualOutput: '280,000 MWh/年',
    themeColor: '#4FB3CC',
    icon: 'wind',
    summary:
      '在 10 块飞地风电场布置 297 台业主自产复合垂直轴风机（80 MW，单机 270 kW，市场价 50%）+ 7 台外采水平轴风机（20 MW，单机 3 MW，金风/远景/明阳）。微观选址严格满足距离 G110 ≥ 1.5D、距居民点 ≥ 500 m、避让鸟类迁徙通道等 6 项准则。',
    highlights: [
      '加权年风速 7.0 m/s @ 120 m（一类资源）',
      '加权年风电小时 2,800 h',
      '复合垂直轴：1.70 元/瓦 · 噪声 ≤ 45 dB(A) @200 m',
      '水平轴 3 MW：3.40 元/瓦 · 145 m 叶轮 · 100 m 轮毂',
      '抗风等级 IIIA/IIIB+T · 内置鸟类保护系统',
      '飞地风电场 2,760 亩 · 100% 避让基本农田/保护区',
    ],
    source: '可研 §3.3',
  },
  {
    id: 'storage',
    slug: 'storage',
    title: '构网型储能',
    subtitle: '18 兆瓦 / 36 兆瓦时',
    capacity: '18 MW / 36 MWh',
    capex: '6,680 万元',
    themeColor: '#8E5BD8',
    icon: 'storage',
    summary:
      '严格按河北省强配 10%×2h 配置 LFP 314 Ah 大单体，1500 V 系统电压，构网型 PCS 提供惯量、一次/二次调频、虚拟同步发电机。模组级液冷（PUE ≤ 1.10）+ 早期氢气检测 + 全氟己酮自动灭火 + UL9540A + NFPA 855 合规。',
    highlights: [
      '与两座 110 kV 升压站合建（K3 / K48）',
      '电池：LFP 磷酸铁锂 314 Ah · 循环寿命 ≥ 6,000 次',
      'PCS：1.0 MW × 18 台（构网型 + VSG）',
      '5 大策略：平滑出力 / 公路负荷调节 / 一次调频 / 削峰填谷 / 现货套利',
      '系统单价 1,800 元/kWh（含 BMS、消防、集装箱）',
      '安全冗余：模组级气体探测 + 防爆 + 异地双备份',
    ],
    source: '可研 §3.4',
  },
  {
    id: 'charging',
    slug: 'charging',
    title: '充换电网络',
    subtitle: '5 兆瓦 · 5 站',
    capacity: '5 MW',
    capex: '450 万元',
    themeColor: '#28C172',
    icon: 'charge',
    summary:
      '沿 60.777 公里走廊布置 5 座充换电站：服务区主站（K28，2.4 MW，含 4×480 kW 双枪超充）+ 收费站子站 + 3 座管理所子站 + 2 台移动充电车。GB/T 18487 + ChaoJi 接口（兼容欧标 CCS2）+ 国际漫游支付。',
    highlights: [
      '服务区主站 2.4 MW · 4×480 kW 超充 + 12×120 kW 快充',
      '油液冷电缆（480 kW 超充）',
      '微信/支付宝/特来电/星星/ChargePoint 跨平台',
      '远程在线运维 · 故障 4 小时响应',
      '远期规划：治超站重卡换电（2 站，2 MW）',
      '与 G110 服务区运营深度协同',
    ],
    source: '可研 §3.5',
  },
  {
    id: 'lighting',
    slug: 'lighting',
    title: '智慧灯杆',
    subtitle: '200 套 · 5G+C-V2X+V2G',
    capacity: '200 杆',
    capex: '960 万元',
    themeColor: '#A6CFDB',
    icon: 'lamp',
    summary:
      '路基段每 170 米一杆（共 200 杆，桥隧段不设），单杆集成 LED 智能照明、5G 微基站（中国铁塔租赁）、C-V2X 车路协同单元、广告屏、离网光伏 600 W、V2G 直流插座 7 kW、环境监测、应急广播、5G+光纤双备份通信。',
    highlights: [
      '杆塔 12 m · 螺栓预埋钢混独立基础',
      '5G 微基站收入：中国铁塔/移动/联通租赁',
      'C-V2X 单元：与 G110 智慧公路深度协同',
      '车路互动：1×7 kW 直流充电插座/杆',
      '环境监测：PM2.5、温湿度、风速、能见度',
      '应急广播 + 紧急呼叫按钮',
    ],
    source: '可研 §3.6',
  },
  {
    id: 'grid-tie',
    slug: 'grid-tie',
    title: '升压并网',
    subtitle: '110 千伏 × 2 座',
    capacity: '2 × 100 MVA',
    capex: '7,835 万元',
    themeColor: '#7A8896',
    icon: 'grid',
    summary:
      '采用 110 kV 双站双回方案：1# 升压站（K3 服务区北）接入 110 kV 沙城变（8 km），2# 升压站（K48 治超站南）接入 110 kV 桑园变（6 km）。35 kV 集电沿 G110 综合管廊共建 65 km，远期预留 220 kV 升级（怀来东变 2027 投运后可升级）。',
    highlights: [
      '主变：110 kV / 35 kV 1×100 MVA × 2 座',
      '出线：LGJ-300 单回 × 2，2 套独立通道',
      '35 kV 集电：65 km，YJV22 240/300 mm² 铜芯',
      'SVG 60 Mvar 总容量 · 动态响应 ≤ 20 ms',
      '储能 18 MW 提供构网惯量（≥ 5 MW·s/MVA）',
      'N-1 工况下系统稳定 · 暂态电压 800 ms 恢复',
    ],
    source: '可研 §3.7 / §4.x',
  },
] as const;

/** 12 个子工程编号（WGS-N） · @source §3.1 */
export const workgroups = [
  { id: 'WGS-1', name: '路基相关光伏', capacity: '12.1 MWp', placement: '路基边坡、桥下、洞口段、管廊顶' },
  { id: 'WGS-2', name: '飞地光伏场', capacity: '30.0 MWp', placement: 'G110 用地外侧 50—500 m，10 块小场' },
  { id: 'WGS-3', name: '路衍 BIPV', capacity: '20.0 MWp', placement: '服务区 8 + 收费 1.5 + 管理所 3 + 治超 2 + 养护 0.5 + 节点 2 + 拓展 3' },
  { id: 'WGS-4', name: '路衍光伏拓展', capacity: '17.9 MWp', placement: '与 G110 联合开发的路侧拓展地块' },
  { id: 'WGS-5', name: '复合垂直轴风电', capacity: '80 MW', placement: '飞地 WF-01/03/05/06/08/10（垂直轴风机 × 297）' },
  { id: 'WGS-6', name: '水平轴风电', capacity: '20 MW', placement: '飞地 WF-02/04/07/09（水平轴风机 × 7）' },
  { id: 'WGS-7', name: '储能', capacity: '18 MW / 36 MWh', placement: '与 110 kV 升压站合建（2 站）' },
  { id: 'WGS-8', name: '充换电', capacity: '5 MW', placement: '服务区主站 + 收费站 + 3 管理所 + 移动' },
  { id: 'WGS-9', name: '智慧灯杆', capacity: '200 杆', placement: '路基段每 170 米 1 杆' },
  { id: 'WGS-10', name: '升压并网', capacity: '110 kV × 2', placement: '1#: K3 服务区北 / 2#: K48 治超站南' },
  { id: 'WGS-11', name: '35 kV 集电', capacity: '65 km', placement: '与 G110 综合管廊共建' },
  { id: 'WGS-12', name: '数字孪生', capacity: '1 套', placement: '中央 + 2 边缘节点' },
] as const;

/** 国产化率 · @source §3.11 */
export const localizationRates = [
  { component: '光伏组件', rate: 100, note: '业主自产' },
  { component: '逆变器', rate: 100, note: '主流国产' },
  { component: '复合垂直轴风机', rate: 100, note: '业主自产' },
  { component: '水平轴风机', rate: 100, note: '金风 / 远景 / 明阳' },
  { component: '储能 PCS', rate: 100, note: '主流国产' },
  { component: '储能电池', rate: 100, note: '宁德 / 比亚迪 / 亿纬' },
  { component: '充电桩', rate: 100, note: '主流国产' },
  { component: '智慧灯杆', rate: 100, note: '主流国产' },
  { component: '110 kV 主变', rate: 100, note: '许继 / 平高 / 西电' },
  { component: '数字孪生', rate: 95, note: '华为 / 阿里 + 自研' },
] as const;
