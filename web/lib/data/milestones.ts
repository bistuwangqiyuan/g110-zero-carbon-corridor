/**
 * 13 项关键里程碑
 * @source 可研第 12 章 / §0.6
 */

export interface Milestone {
  readonly id: string;
  readonly date: string;
  readonly title: string;
  readonly category: '前期' | '建设' | '并网' | '运营' | '收尾';
  readonly description: string;
  readonly deliverables: readonly string[];
}

export const milestones: readonly Milestone[] = [
  {
    id: 'M01',
    date: '2025 Q4',
    title: '可行性研究报告通过专家评审',
    category: '前期',
    description: '由中咨海外/电力规划设计总院组织专家评审通过',
    deliverables: ['可研报告 V2.0', '专家评审意见'],
  },
  {
    id: 'M02',
    date: '2026 Q1',
    title: '项目核准与备案',
    category: '前期',
    description: '河北省发改委核准 + 国家能源局备案',
    deliverables: ['核准批复', '备案证'],
  },
  {
    id: 'M03',
    date: '2026 Q2',
    title: '13 项协议签署',
    category: '前期',
    description: '与 G110 项目公司、地方政府、电网、客户的所有合作协议',
    deliverables: ['13 项合同 + 备忘录'],
  },
  {
    id: 'M04',
    date: '2026 Q2',
    title: '项目融资关闭（FC）',
    category: '前期',
    description: '资本金到位 + 银团贷款协议签署 + 绿色债券一期发行',
    deliverables: ['资本金验资', '银团协议', '债券发行'],
  },
  {
    id: 'M05',
    date: '2026 Q3',
    title: '主体开工',
    category: '建设',
    description: 'G110 主体工程同步开工 + 电站项目开工',
    deliverables: ['开工报告', '现场指挥部'],
  },
  {
    id: 'M06',
    date: '2027 Q2',
    title: '飞地光伏 + 飞地风电主体完成',
    category: '建设',
    description: '与 G110 主体工程脱钩的飞地部分先行完成',
    deliverables: ['飞地完工报告'],
  },
  {
    id: 'M07',
    date: '2027 Q4',
    title: '110 kV 升压站建成',
    category: '建设',
    description: '1#（K3）+ 2#（K48）升压站及 35 kV 集电完成',
    deliverables: ['启动方案', '电网批复'],
  },
  {
    id: 'M08',
    date: '2028 Q1',
    title: '路衍设施 BIPV + 智慧灯杆建成',
    category: '建设',
    description: '与 G110 服务区/收费站/管理所等同步完工',
    deliverables: ['路衍验收'],
  },
  {
    id: 'M09',
    date: '2028 Q2',
    title: '储能系统并网调试',
    category: '建设',
    description: '储能 18 MW/36 MWh 启动调试',
    deliverables: ['储能调试报告'],
  },
  {
    id: 'M10',
    date: '2028 Q3',
    title: '路基相关光伏 + 充换电站建成',
    category: '建设',
    description: '与 G110 路基同步完工',
    deliverables: ['路基光伏验收', '充电站验收'],
  },
  {
    id: 'M11',
    date: '2028-09',
    title: '全场并网投运（COD）',
    category: '并网',
    description: '198 MW 总装机全部并网；与 G110 商业运营同步',
    deliverables: ['并网证书', '商业运营公告'],
  },
  {
    id: 'M12',
    date: '2028-10',
    title: '商业运营首日',
    category: '运营',
    description: '电站特许经营期 25 年开始（2028-10-01—2053-09-30）',
    deliverables: ['商业运营报告 Day 1'],
  },
  {
    id: 'M13',
    date: '2053-09',
    title: '特许经营期满',
    category: '收尾',
    description: '设备移交方案与残值评估；可申请二期续约',
    deliverables: ['移交报告', '残值评估'],
  },
] as const;
