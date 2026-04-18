/**
 * 与 G110 主体工程协同
 * @source 可研第 6 章 / §10.4 / §10.9
 */

/** G110 主体工程概况 · @source §1.1 */
export const g110Project = {
  fullName: '北京至拉萨国家高速 G110 怀来至下花园段一级公路',
  totalKm: 60.777,
  speed: 60,
  lanes: '双向四车道',
  totalInvestmentBillion: 80,
  feasibilityVersion: 'V2.0 · 中咨海外 2025-06',
  concessionYears: 25,
  startDate: '2026-Q3',
  operationDate: '2028-10-01',
  endDate: '2053-09-30',
} as const;

/** 6 大共建协议 · @source §6.4 */
export const cooperationAgreements = [
  {
    title: '路基边坡光伏租赁',
    party: 'G110 项目公司',
    term: '25 年',
    payment: '一次性 2,000 万元（折算 25 年租金）',
    benefit: 'G110 获得稳定租金',
  },
  {
    title: '飞地用地征用',
    party: '怀来县/下花园区政府',
    term: '40 年',
    payment: '征地+复垦 8,500 万元（一次性）',
    benefit: '地方政府税收',
  },
  {
    title: '路衍设施 BIPV',
    party: 'G110 项目公司',
    term: '25 年',
    payment: '光伏自建自营 + 节约电费 0.10 元/kWh 让利',
    benefit: 'G110 节约电费',
  },
  {
    title: '管廊共建',
    party: 'G110 项目公司',
    term: '25 年',
    payment: '一次性 1,500 万元（35 kV 集电线敷设）',
    benefit: 'G110 减少征地 + 节约线路投资',
  },
  {
    title: '智慧灯杆共建',
    party: 'G110 项目公司',
    term: '25 年',
    payment: '一次性 800 万元 + 5G 微基站租赁分成',
    benefit: '5G+C-V2X 智慧化升级',
  },
  {
    title: '充换电服务',
    party: 'G110 项目公司',
    term: '25 年',
    payment: '充换电站投资+运营自负',
    benefit: '服务区/充电增值业务',
  },
] as const;

/** 25 年协同价值分项 · @source §10.4 / §10.9 */
export const synergyValue = [
  {
    item: '直接电费节约',
    detail: '每年向 G110 提供 31,500 MWh 自用电，按目录电价 0.735 元/kWh，年节约 992 万元（让利 0.10 元/kWh），25 年累计 2.48 亿元',
    valueRange: '2.48 亿元',
    color: '#F5C342',
  },
  {
    item: '租金收入',
    detail: 'G110 获边坡租赁 2,000 万 + BIPV 屋顶租金 + 管廊共建 1,500 万 + 智慧灯杆 800 万',
    valueRange: '0.43 亿元',
    color: '#4FB3CC',
  },
  {
    item: '5G+C-V2X 智慧化',
    detail: '智慧灯杆基础设施 + 5G 微基站 + 路侧 RSU，G110 直接获得智慧高速能力，节约自建投资',
    valueRange: '0.20-0.30 亿元',
    color: '#28C172',
  },
  {
    item: '管廊与征地共享',
    detail: '35 kV 集电与 G110 综合管廊合建，节约管廊投资约 1,800 万；飞地征地与公路用地协调办理',
    valueRange: '0.18 亿元',
    color: '#A6CFDB',
  },
  {
    item: '形象/品牌价值',
    detail: '"G110 零碳走廊"国家级示范品牌，提升 G110 项目公司 ESG 评级、绿色融资能力、长期客户黏性',
    valueRange: '0.15-0.50 亿元',
    color: '#8E5BD8',
  },
  {
    item: '碳资产共享',
    detail: 'G110 用电的减排量按比例归属 G110，用于其碳中和目标',
    valueRange: '0.10-0.30 亿元',
    color: '#21A865',
  },
  {
    item: '服务区充电增值',
    detail: '充电桩流量带来服务区餐饮、住宿、便利店增值收入分成（可按 5—10% 分给 G110）',
    valueRange: '0.15-0.50 亿元',
    color: '#176B40',
  },
] as const;

export const synergyTotal = {
  rangeLow: 3.40,
  rangeHigh: 5.00,
  unit: '亿元',
  baselinePoint: 4.00,
  source: '可研 §10.9',
} as const;

/** 13 项协议清单 · @source §6.4 */
export const agreementList = [
  '路基边坡光伏租赁协议（边界 SOR-1）',
  '路衍设施 BIPV 屋顶/车棚租赁协议（边界 SOR-2）',
  '飞地征地与复垦协议（边界 SOR-3）',
  '35 kV 集电管廊共建协议（边界 SOR-4）',
  '智慧灯杆共建协议（边界 SOR-5）',
  '充换电服务运营协议（边界 SOR-6）',
  '公路自用替代用电协议（边界 SOR-7）',
  '隧道照明专项供电协议（边界 SOR-8）',
  '5G+C-V2X 数据接口协议（边界 SOR-9）',
  '环境监测数据共享协议（边界 SOR-10）',
  '应急联动与救援协议（边界 SOR-11）',
  '运维窗口期协调协议（边界 SOR-12）',
  '联合品牌"G110 零碳走廊"使用协议（边界 SOR-13）',
] as const;

/** 边界划分七大原则 · @source §6.3 */
export const boundaryPrinciples = [
  { principle: '财务边界独立', detail: '电站项目公司独立运营 + 独立融资' },
  { principle: '物理共用、产权独立', detail: 'G110 物理建筑物提供租赁，电站设备产权完全归电站公司' },
  { principle: '风险隔离', detail: 'G110 主体工程的设计/施工/运营风险不传导至电站' },
  { principle: '协同收益分摊', detail: '联合品牌、5G 增值、充电增值等协同收益按合同分摊' },
  { principle: '安全责任清晰', detail: '设备安全归电站、行车安全归 G110，发生事故按责任界面处置' },
  { principle: '运维窗口协调', detail: '光伏清洗/风机维护/储能巡检与公路养护排期协调' },
  { principle: '退出机制', detail: '25 年特许经营期满设备移交方案与残值评估机制' },
] as const;
