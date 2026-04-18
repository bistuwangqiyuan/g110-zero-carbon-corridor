/**
 * 项目身份与核心物理/装机数据
 * 数据全部源自《张家口怀来 G110-62 公里风光电站可行性研究报告》V2.0 (2026-04-18)
 *
 * @source 可研 §0.1—§0.4 / §1.3 / §2.x
 */

export const project = {
  /** 项目正式名称 */
  fullName: '张家口怀来 G110 国道交通走廊路衍式风光储充一体化清洁能源电站项目',
  /** 品牌简称 */
  brandShort: 'G110 零碳走廊',
  brandEn: 'G110 Zero-Carbon Corridor',
  /** 项目代号 */
  code: 'ZJK-HL-G110-RPV',
  /** 业主与合作方 */
  parties: {
    owner: '电站项目公司（待组建）',
    partner: 'G110 项目公司（特许经营者）',
    region: '河北省张家口市怀来县（K0—K42.6）+ 下花园区（K42.6—K60.777）',
    feasibilityVersion: 'V2.0 · 2026-04-18',
  },
  /** 主标语 */
  taglineCN: '60.777 公里 · 路与光的能源走廊',
  taglineEN: 'The Highway That Powers Itself',
  /** 副标语 */
  subtitleCN: '国内首个真正路衍式风光储充一体化清洁能源走廊',
  /** 走廊物理 */
  corridor: {
    totalLengthKm: 60.777,
    subgradeKm: 33.897,
    bridgeKm: 11.645,
    tunnelKm: 15.235,
    bridgeTunnelKm: 26.88,
    longestTunnelKm: 8.4,
    longestTunnelLocation: 'K22.6—K31.0',
    bridgeCount: 38,
    tunnelCount: 8,
    elevationRangeM: [540, 1180] as const,
    longitudeRange: '东经 115°15′—115°51′',
    latitudeRange: '北纬 40°20′—40°33′',
    distanceToBeijingKm: 110,
    distanceToZhangjiakouKm: 90,
    designSpeedKmh: 60,
    g110Investor: 'G110 项目公司（待中标）',
    g110ConcessionYears: 25,
    g110OperationStart: '2028-10',
    g110ConcessionEnd: '2053-09',
  },
  /** 装机一览 */
  capacity: {
    /** 光伏装机（兆瓦峰） */
    solarMWp: 80,
    /** 风电装机（兆瓦） */
    windMW: 100,
    /** 风电细分 */
    windVerticalMW: 80,
    windHorizontalMW: 20,
    /** 储能 */
    storagePowerMW: 18,
    storageEnergyMWh: 36,
    storageDurationH: 2,
    /** 充电 */
    chargingPowerMW: 5,
    chargingStations: 5,
    /** 智慧灯杆 */
    smartLamps: 200,
    smartLampSpacingM: 170,
    /** 升压站 */
    substations110kvCount: 2,
    /** 飞地 */
    enclaveSitesCount: 10,
    enclaveAreaMu: 2760,
    /** 路衍设施屋顶/车棚 */
    rooftopAreaSqm: 80_000,
    /** 总并网装机 */
    totalGridConnectedMW: 198,
  },
  /** 关键日期 */
  schedule: {
    constructionStart: '2026-Q3',
    gridConnection: '2028-09',
    commercialOperation: '2028-10-01',
    concessionEnd: '2053-09-30',
    /** 总工期 */
    totalDurationMonths: 36,
  },
  /** 战略定位 */
  positioning: [
    {
      level: '国家级',
      role: '"交能融合"国家示范项目 · 国家可再生能源示范区"标志性工程"',
      icon: 'national',
    },
    {
      level: '京津冀',
      role: '京津冀绿电直供示范 · 河北省"交通+能源"融合先行段',
      icon: 'regional',
    },
    {
      level: '张家口',
      role: '"零碳走廊"代表项目 · 怀来县/下花园区税收来源',
      icon: 'city',
    },
    {
      level: '公路级',
      role: 'G110 主体工程"绿色一级公路"配套 · "路衍能源"经济补充',
      icon: 'highway',
    },
    {
      level: '行业级',
      role: '中国第一条真正路衍式风光储充走廊（依附公路本体）',
      icon: 'industry',
    },
  ] as const,
  /** 政策依据 */
  policyAlignment: [
    { title: '《2030 前碳达峰行动方案》', date: '2021-10', authority: '国务院', highlight: false },
    { title: '《"十四五"现代能源体系规划》', date: '2022-03', authority: '国家发改委 / 能源局', highlight: false },
    { title: '《"十四五"新型储能发展实施方案》', date: '2022-03', authority: '国家发改委 / 能源局', highlight: false },
    { title: '《关于构建新型电力系统行动方案 (2024—2027)》', date: '2024-08', authority: '国家发改委 / 能源局', highlight: false },
    { title: '《关于推动交通运输与能源融合发展的指导意见》', date: '2024-12', authority: '交通运输部 / 能源局', highlight: true },
    { title: '《张家口可再生能源示范区"十五五"建设方案》', date: '2024-11', authority: '河北省', highlight: false },
    { title: '《张家口"零碳走廊"建设导则》', date: '2025-03', authority: '河北省', highlight: true },
    { title: 'G110 特许经营方案（2025-06）', date: '2025-06', authority: '中咨海外', highlight: true },
  ] as const,
  /** 站点元信息（用于 SEO） */
  meta: {
    siteName: 'G110 零碳走廊 · 官方网站',
    description:
      'G110 零碳走廊 · 张家口怀来 G110 国道 60.777 公里风光储充一体化清洁能源电站。光伏 80 MWp + 风电 100 MW + 储能 18 MW/36 MWh + 充换电 5 MW + 智慧灯杆 200 套，年发电量 4.05 亿千瓦时，年减排 CO₂ 28.4 万吨。',
    keywords: [
      '路衍式光伏',
      '交能融合',
      '零碳走廊',
      'G110',
      '张家口可再生能源示范区',
      '风光储充',
      '复合垂直轴风机',
      '京津冀绿电',
      '构网型储能',
      '智慧高速',
    ],
    url: 'https://g110-zero-carbon-corridor.netlify.app',
  },
} as const;

export type Project = typeof project;
