/**
 * 24 项风险矩阵
 * @source 可研第 11 章
 */

export type RiskCategory =
  | '政策'
  | '资源'
  | '协同'
  | '工程建设'
  | '消纳/电价'
  | '财务'
  | '运营'
  | '环境社会';

export type RiskLevel = 'red' | 'amber' | 'green';

export interface Risk {
  readonly id: string;
  readonly category: RiskCategory;
  readonly title: string;
  readonly description: string;
  /** 缓释前 */
  readonly probabilityBefore: 1 | 2 | 3 | 4 | 5;
  readonly impactBefore: 1 | 2 | 3 | 4 | 5;
  readonly levelBefore: RiskLevel;
  /** 缓释措施 */
  readonly mitigation: readonly string[];
  /** 缓释后 */
  readonly probabilityAfter: 1 | 2 | 3 | 4 | 5;
  readonly impactAfter: 1 | 2 | 3 | 4 | 5;
  readonly levelAfter: RiskLevel;
  readonly source: string;
}

export const risks: readonly Risk[] = [
  {
    id: 'R-01',
    category: '政策',
    title: '上网电价下调',
    description: '河北煤电基准价或现货市场长期 LMP 下行（< 0.30 元/kWh）',
    probabilityBefore: 3,
    impactBefore: 4,
    levelBefore: 'amber',
    mitigation: [
      '签长期 PPA 锁价（数据中心 15 年长协 0.38 元/kWh）',
      '布局 25% 长协 + 30% 自用（不受煤电基准价影响）',
      '储能现货套利对冲',
    ],
    probabilityAfter: 2,
    impactAfter: 2,
    levelAfter: 'green',
    source: '可研 §11.2.1',
  },
  {
    id: 'R-02',
    category: '政策',
    title: '强配储能比例上调',
    description: '河北强配比例由 10%×2h 调整至 15%×4h',
    probabilityBefore: 3,
    impactBefore: 3,
    levelBefore: 'amber',
    mitigation: [
      '储能场地预留 50% 扩容空间',
      '与电池厂家签可重新谈判扩容条款',
    ],
    probabilityAfter: 2,
    impactAfter: 2,
    levelAfter: 'green',
    source: '可研 §11.2.2',
  },
  {
    id: 'R-03',
    category: '政策',
    title: 'CCER 重启不及预期',
    description: 'CCER 备案标准提高、签发减慢',
    probabilityBefore: 3,
    impactBefore: 2,
    levelBefore: 'amber',
    mitigation: [
      '基准情景不计 CCER 收入',
      '同步申请 VCS / Gold Standard 国际碳市场',
    ],
    probabilityAfter: 2,
    impactAfter: 1,
    levelAfter: 'green',
    source: '可研 §11.2.3',
  },
  {
    id: 'R-04',
    category: '政策',
    title: '绿电交易市场调整',
    description: '京津冀绿电跨区交易规则变更',
    probabilityBefore: 2,
    impactBefore: 3,
    levelBefore: 'green',
    mitigation: [
      '15 年长协约束力',
      '电力交易中心强力支持',
    ],
    probabilityAfter: 1,
    impactAfter: 2,
    levelAfter: 'green',
    source: '可研 §11.2.4',
  },
  {
    id: 'R-05',
    category: '资源',
    title: '风资源年际波动',
    description: '风速年际波动 ±10%',
    probabilityBefore: 4,
    impactBefore: 3,
    levelBefore: 'amber',
    mitigation: [
      '5 测风塔 ≥ 3 年实测',
      'P50/P75/P90 全测算',
      '保险产品对冲',
    ],
    probabilityAfter: 3,
    impactAfter: 2,
    levelAfter: 'green',
    source: '可研 §11.3.1',
  },
  {
    id: 'R-06',
    category: '资源',
    title: '光资源年际波动',
    description: '辐照量年际波动 ±5%',
    probabilityBefore: 4,
    impactBefore: 2,
    levelBefore: 'green',
    mitigation: [
      '3 辐照站 ≥ 3 年实测',
      'P50/P75/P90 全测算',
    ],
    probabilityAfter: 3,
    impactAfter: 1,
    levelAfter: 'green',
    source: '可研 §11.3.2',
  },
  {
    id: 'R-07',
    category: '协同',
    title: 'G110 主体工程延期',
    description: 'G110 工期延期至 2029 年以后',
    probabilityBefore: 3,
    impactBefore: 4,
    levelBefore: 'red',
    mitigation: [
      '电站项目分步并网（飞地 + 升压站可独立）',
      '与 G110 项目公司签同步并网备忘录',
      '路衍部分可分阶段安装',
    ],
    probabilityAfter: 2,
    impactAfter: 2,
    levelAfter: 'green',
    source: '可研 §11.4.1',
  },
  {
    id: 'R-08',
    category: '协同',
    title: 'G110 自用电协议谈不成',
    description: 'G110 项目公司不接受 0.10 元/kWh 让利',
    probabilityBefore: 2,
    impactBefore: 3,
    levelBefore: 'amber',
    mitigation: [
      '基准情景下让利至 0.20 元/kWh（仍有 0.535 元/kWh 收益）',
      '替代方案：直接现货市场上网',
    ],
    probabilityAfter: 1,
    impactAfter: 2,
    levelAfter: 'green',
    source: '可研 §11.4.2',
  },
  {
    id: 'R-09',
    category: '协同',
    title: 'G110 边坡施工质量影响光伏',
    description: '边坡稳定性不足、防排水不达标',
    probabilityBefore: 2,
    impactBefore: 3,
    levelBefore: 'amber',
    mitigation: [
      '光伏施工前对边坡进行二次评估',
      '签订共建质量协议 + 监理双轨',
    ],
    probabilityAfter: 1,
    impactAfter: 2,
    levelAfter: 'green',
    source: '可研 §11.4.3',
  },
  {
    id: 'R-10',
    category: '工程建设',
    title: '组件/风机供应延期',
    description: '业主自产组件/垂直轴风机产能不足',
    probabilityBefore: 2,
    impactBefore: 3,
    levelBefore: 'amber',
    mitigation: [
      '业主关联方提前 18 个月签订排产协议',
      '20% 备份采用外采（隆基/天合/晶科 + 金风/远景）',
    ],
    probabilityAfter: 1,
    impactAfter: 2,
    levelAfter: 'green',
    source: '可研 §11.5.1',
  },
  {
    id: 'R-11',
    category: '工程建设',
    title: '吊装与运输瓶颈',
    description: '复合垂直轴风机重达 80 t，山区运输受限',
    probabilityBefore: 3,
    impactBefore: 2,
    levelBefore: 'amber',
    mitigation: [
      '提前与运输方/G110 项目部协调"窗口运输"',
      '场内拼装 + 大件运输许可',
    ],
    probabilityAfter: 2,
    impactAfter: 1,
    levelAfter: 'green',
    source: '可研 §11.5.2',
  },
  {
    id: 'R-12',
    category: '工程建设',
    title: '高山地段冬季施工受阻',
    description: '隧道顶 K22-K31 段冬季气温 -20°C',
    probabilityBefore: 4,
    impactBefore: 2,
    levelBefore: 'amber',
    mitigation: [
      '错峰施工：4-10 月窗口',
      '保温措施 + 加热混凝土',
    ],
    probabilityAfter: 3,
    impactAfter: 1,
    levelAfter: 'green',
    source: '可研 §11.5.3',
  },
  {
    id: 'R-13',
    category: '消纳/电价',
    title: '北京电力交易中心现货价格 < 0.20 元/kWh',
    description: '弃风弃光率上升，现货价低迷',
    probabilityBefore: 2,
    impactBefore: 4,
    levelBefore: 'amber',
    mitigation: [
      '储能现货套利',
      '40% 长协（数据中心 + 公路自用）锁价',
      '智慧消纳系统动态优化',
    ],
    probabilityAfter: 1,
    impactAfter: 2,
    levelAfter: 'green',
    source: '可研 §11.6.1',
  },
  {
    id: 'R-14',
    category: '消纳/电价',
    title: '数据中心长协违约',
    description: '怀来大数据基地客户因经营问题违约',
    probabilityBefore: 1,
    impactBefore: 4,
    levelBefore: 'amber',
    mitigation: [
      '签订长协前评估客户信用',
      '合同含违约金条款 + 银行履约保函',
      '保留 30% 现货上网灵活性',
    ],
    probabilityAfter: 1,
    impactAfter: 2,
    levelAfter: 'green',
    source: '可研 §11.6.2',
  },
  {
    id: 'R-15',
    category: '财务',
    title: '银行贷款利率上行',
    description: '央行加息 50 BP 以上',
    probabilityBefore: 2,
    impactBefore: 2,
    levelBefore: 'green',
    mitigation: [
      '提前锁定固定利率',
      '绿色债券 3.80% 替代部分贷款',
    ],
    probabilityAfter: 1,
    impactAfter: 1,
    levelAfter: 'green',
    source: '可研 §11.7.1',
  },
  {
    id: 'R-16',
    category: '财务',
    title: '建设期成本超概',
    description: '动态投资超出 71,099 万 + 5%',
    probabilityBefore: 2,
    impactBefore: 3,
    levelBefore: 'amber',
    mitigation: [
      '预备费 5% + 工程保险',
      '关键设备 EPC 总价合同',
      '严格变更管理',
    ],
    probabilityAfter: 1,
    impactAfter: 2,
    levelAfter: 'green',
    source: '可研 §11.7.2',
  },
  {
    id: 'R-17',
    category: '财务',
    title: '汇率与通胀',
    description: '设备进口部分 + 长期通胀',
    probabilityBefore: 2,
    impactBefore: 1,
    levelBefore: 'green',
    mitigation: [
      '设备 100% 国产',
      'PPA 价格指数化条款',
    ],
    probabilityAfter: 1,
    impactAfter: 1,
    levelAfter: 'green',
    source: '可研 §11.7.3',
  },
  {
    id: 'R-18',
    category: '运营',
    title: '设备故障与停机',
    description: '关键设备故障导致发电损失',
    probabilityBefore: 3,
    impactBefore: 2,
    levelBefore: 'amber',
    mitigation: [
      '5 年质保 + 10 年延保',
      '财产保险 + 营业中断险',
      '智能运维 + 备件库',
    ],
    probabilityAfter: 2,
    impactAfter: 1,
    levelAfter: 'green',
    source: '可研 §11.8.1',
  },
  {
    id: 'R-19',
    category: '运营',
    title: '组件衰减超预期',
    description: '25 年衰减 > 12%',
    probabilityBefore: 2,
    impactBefore: 3,
    levelBefore: 'amber',
    mitigation: [
      '业主关联方 25 年衰减承诺 + 银行保函',
      '组件级 IV 监测，提前发现',
    ],
    probabilityAfter: 1,
    impactAfter: 2,
    levelAfter: 'green',
    source: '可研 §11.8.2',
  },
  {
    id: 'R-20',
    category: '运营',
    title: '储能寿命与安全',
    description: '储能循环寿命不足 / 热失控',
    probabilityBefore: 2,
    impactBefore: 4,
    levelBefore: 'red',
    mitigation: [
      'LFP 314 Ah 循环 ≥ 6,000 次（2 次/日 × 8 年）',
      'UL9540A + NFPA 855 全合规',
      '模组级气体探测 + 全氟己酮自动灭火',
      '保险覆盖',
    ],
    probabilityAfter: 1,
    impactAfter: 2,
    levelAfter: 'green',
    source: '可研 §11.8.3',
  },
  {
    id: 'R-21',
    category: '环境社会',
    title: '鸟撞与生态影响',
    description: '风机鸟撞引发 NGO 关注',
    probabilityBefore: 2,
    impactBefore: 3,
    levelBefore: 'amber',
    mitigation: [
      '鸟类雷达 + AI 识别（4 套）',
      '迁徙季限速 + 黑色叶尖 + 防鸟红色脉冲灯',
      '与野保协会合作监测',
    ],
    probabilityAfter: 1,
    impactAfter: 2,
    levelAfter: 'green',
    source: '可研 §11.9.1',
  },
  {
    id: 'R-22',
    category: '环境社会',
    title: '光伏反光对行车安全',
    description: '组件反光对行车视线影响',
    probabilityBefore: 2,
    impactBefore: 4,
    levelBefore: 'red',
    mitigation: [
      '车棚 BIPV 强制 ≤ 5° 倾角 + 防眩涂层',
      '边坡 BIPV 朝向背离行车方向',
      '设计阶段眩光仿真',
    ],
    probabilityAfter: 1,
    impactAfter: 2,
    levelAfter: 'green',
    source: '可研 §11.9.2',
  },
  {
    id: 'R-23',
    category: '环境社会',
    title: '征地与社区矛盾',
    description: '飞地征地 2,760 亩 + 居民拆迁',
    probabilityBefore: 2,
    impactBefore: 3,
    levelBefore: 'amber',
    mitigation: [
      '飞地避让基本农田/居民点',
      '征地补偿高于政府指导价 10—15%',
      '设社区联络办公室',
    ],
    probabilityAfter: 1,
    impactAfter: 2,
    levelAfter: 'green',
    source: '可研 §11.9.3',
  },
  {
    id: 'R-24',
    category: '环境社会',
    title: '应急事故',
    description: '火灾/雷击/电气事故/人员伤亡',
    probabilityBefore: 2,
    impactBefore: 5,
    levelBefore: 'red',
    mitigation: [
      '13 项应急预案（火灾、雷击、洪涝、电气、人员、储能、化学、运输、网络安全、反恐、生物、化学、自然灾害）',
      '全员应急演练 ≥ 4 次/年',
      '保险全覆盖',
    ],
    probabilityAfter: 1,
    impactAfter: 3,
    levelAfter: 'green',
    source: '可研 §11.10',
  },
] as const;

/** 风险等级阈值（P × I） */
export function riskLevelOf(p: number, i: number): RiskLevel {
  const score = p * i;
  if (score >= 12) return 'red';
  if (score >= 6) return 'amber';
  return 'green';
}

/** 13 项应急预案 · @source §11.11 */
export const emergencyPlans = [
  '火灾应急预案',
  '雷击应急预案',
  '洪涝/山洪应急预案',
  '电气事故应急预案',
  '人员伤亡应急预案',
  '储能热失控应急预案',
  '化学品泄漏应急预案',
  '大件运输事故应急预案',
  '网络安全事件应急预案',
  '反恐与公共安全应急预案',
  '生物入侵/疫病应急预案',
  '环境污染应急预案',
  '极端自然灾害应急预案',
] as const;

/** 保险方案 · @source §11.12 */
export const insurancePlan = [
  { policy: '建工一切险（CAR）', coverage: '建设期全险', sumInsured: '动态投资 71,099 万元' },
  { policy: '财产一切险（PAR）', coverage: '运营期设备', sumInsured: '设备净值（年度更新）' },
  { policy: '机器损坏险（MB）', coverage: '主要机电设备', sumInsured: '主要设备 100%' },
  { policy: '营业中断险（BI）', coverage: '12 个月毛利', sumInsured: '17,678 万元' },
  { policy: '公众责任险', coverage: '第三方人身/财产', sumInsured: '5,000 万元/事件' },
  { policy: '环境责任险', coverage: '环境污染', sumInsured: '2,000 万元/事件' },
  { policy: '高管责任险（D&O）', coverage: '董监高责任', sumInsured: '1,000 万元/事件' },
  { policy: '网络安全险', coverage: '数据/系统事件', sumInsured: '1,000 万元/事件' },
] as const;
