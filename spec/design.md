# Design Specification

> 项目：张家口怀来 G110 风光储充走廊电站官方网站 · 视觉与技术设计规范
> 版本：v1.0 · 2026-04-19
> 上游：requirements.md
> 下游：tasks.md

---

## 1. 设计哲学（Design Principles）

### 1.1 五大原则
| # | 原则 | 含义 |
|---|---|---|
| P1 | **National Gravitas（国家级厚重感）** | 作为国家级"交能融合"示范项目门户，须具备政府/国企级正式感；不娱乐化，不轻浮 |
| P2 | **Data Honesty（数据诚实）** | 所有数字精确、带来源、可追溯；不夸大、不隐瞒；三档情景同框披露 |
| P3 | **Energy Aesthetic（能源美学）** | 视觉语言以阳光、风、电、光、储为意象；色彩冷峻而有温度 |
| P4 | **Engineering Clarity（工程清晰）** | 信息层次分明、术语统一、图表可读；区分"决策者视角"和"工程师视角" |
| P5 | **Accessible Excellence（无障碍卓越）** | WCAG AA、键盘可达、屏幕阅读器友好；高对比度可选 |

### 1.2 参考标杆
- Ørsted, Iberdrola, NextEra Energy, EDF Renewables 全球级新能源公司官网
- 国家电网、长江三峡集团、协合新能源等中国央企级官网
- 数字孪生平台 (Bentley iTwin, Siemens Xcelerator)
- ESG 报告级数据透明度（Apple, Microsoft Sustainability）

---

## 2. 品牌识别（Brand Identity）

### 2.1 项目品牌
- **正式名称**：张家口怀来 G110 国道交通走廊路衍式风光储充一体化清洁能源电站
- **品牌简称**：G110 零碳走廊（G110 Zero-Carbon Corridor）
- **英文标识**：G110 RPV · Zhangjiakou Huailai
- **品牌口号 Tagline**：
  - 中文：「**60.777 公里 · 路与光的能源走廊**」
  - 英文：「**The Highway That Powers Itself**」
- **副标语**：国内首个真正路衍式风光储充一体化清洁能源走廊

### 2.2 标志系统（Logo Concept）
> 由两个同心圆环组成，外环代表风（Wind），内环渐变表光（Solar），中央水平线代表 G110 国道；下方文字"G110 零碳走廊"。
> Logo 实现：SVG 内联，可适配单色 / 反白 / 多彩三种场景。

```
       ╭──────────╮         ◐  外圆：风（湖蓝渐变）
       │   ◐  ─  ◐  │       ─  中线：G110 国道（金色）
       ╰──────────╯         ◐  内圆：光（日金渐变）
       G110 零碳走廊
```

---

## 3. 色彩系统（Color System）

### 3.1 主色板（OKLCH 色彩空间）
> 基于 OKLCH 保证跨屏一致性与更精准的对比度控制。

| Token | OKLCH | HEX | 含义 | 使用 |
|---|---|---|---|---|
| `--color-corridor-deep` | oklch(20% 0.04 240) | #0B1B2B | 走廊深空蓝 | 主背景 / 深色模式底色 |
| `--color-corridor-night` | oklch(28% 0.05 240) | #102942 | 走廊夜空 | 卡片背景 |
| `--color-solar-gold` | oklch(82% 0.16 85) | #F5C342 | 日金 | 光伏意象 / 强调 / CTA |
| `--color-solar-amber` | oklch(72% 0.18 60) | #E89A2C | 暖琥珀 | 光伏次级 |
| `--color-wind-cyan` | oklch(72% 0.13 200) | #4FB3CC | 风蓝 | 风电意象 |
| `--color-wind-deep` | oklch(45% 0.10 220) | #2C6587 | 深风蓝 | 风电次级 |
| `--color-storage-violet` | oklch(58% 0.18 295) | #8E5BD8 | 储能紫 | 储能意象 |
| `--color-charge-green` | oklch(72% 0.18 152) | #28C172 | 充电绿 | 充电意象 / 减排 |
| `--color-grid-silver` | oklch(78% 0.02 240) | #B5BFC8 | 电网银 | 电网/中性 |
| `--color-warning-red` | oklch(58% 0.20 28) | #D9434A | 风险红 | 红色风险 |
| `--color-warning-amber` | oklch(75% 0.16 75) | #E8A724 | 风险黄 | 黄色风险 |
| `--color-success-green` | oklch(65% 0.15 152) | #21A865 | 风险绿 | 绿色风险 / 通过 |

### 3.2 中性色阶
| Token | 用途 |
|---|---|
| `--color-neutral-50` … `--color-neutral-950` | 文字 / 边框 / 分割 |

### 3.3 主题模式
- **默认：深色模式**（深空蓝 → 夜空 → 文字浅银白），最契合"夜空中的风光发电"意象
- **可选：浅色模式**（云白底 → 文字深空蓝），用于打印 / 政府报告浏览

### 3.4 渐变库
- `bg-corridor-hero`：从深空蓝 → 风蓝 → 日金的 135° 渐变
- `bg-solar-aurora`：日金 → 琥珀的径向光晕
- `bg-wind-stream`：风蓝 → 深风蓝 → 透明的水平条纹
- `bg-storage-pulse`：储能紫脉冲

---

## 4. 字体系统（Typography）

### 4.1 字体族
| 用途 | 中文 | 英文/数字 | 备选 |
|---|---|---|---|
| 标题 Display | "Noto Serif SC" 思源宋体 | "Cormorant Garamond" / "Playfair Display" | serif |
| 正文 Body | "Noto Sans SC" 思源黑体 | "Inter" | system-ui |
| 数字/技术 | — | "JetBrains Mono" / "IBM Plex Mono" | ui-monospace |
| 数据大字 | "Noto Sans SC" 加粗 | "Inter" Tight Variant | system-ui |

> 中文宋体作为标题，传达"国家级厚重感"；英文 Cormorant 古典优雅。
> 正文统一思源/Inter 现代清晰；技术参数用等宽字体增强工程感。

### 4.2 字号刻度（Type Scale 1.250 Major Third）
| Token | px | 用途 |
|---|---|---|
| display-2xl | 96 | Hero 主标题 |
| display-xl | 72 | 章节大标 |
| display-lg | 60 | 数据巨字 |
| display-md | 48 | 二级标题 |
| display-sm | 36 | 卡片标题 |
| heading-xl | 30 | h1 |
| heading-lg | 24 | h2 |
| heading-md | 20 | h3 |
| body-lg | 18 | 引语正文 |
| body-md | 16 | 正文 |
| body-sm | 14 | 标注 |
| caption | 12 | 来源 / 注释 |

### 4.3 行高与字重
- 标题行高 1.1—1.25
- 正文行高 1.6—1.75
- 字重：300（细）/ 400（常规）/ 500（中）/ 600（半粗）/ 700（粗）

---

## 5. 间距与栅格（Spacing & Grid）

### 5.1 间距刻度（Tailwind 默认 4px 基础单位）
- xs 4 / sm 8 / md 16 / lg 24 / xl 32 / 2xl 48 / 3xl 64 / 4xl 96 / 5xl 128

### 5.2 栅格
- **桌面**：12 列 / 间距 24px / 最大内容宽 1280px / Hero 满屏 100vw
- **平板**：8 列 / 间距 20px
- **手机**：4 列 / 间距 16px
- 大屏 4K：内容居中保持 1440px，外侧装饰拓展

### 5.3 容器宽度
| 名称 | 宽度 |
|---|---|
| `container-narrow` | 768px（专题文章）|
| `container-default` | 1280px（一般页面）|
| `container-wide` | 1440px（数据/图表大屏）|
| `container-full` | 100% |

---

## 6. 元素与组件库（Component Library）

### 6.1 基础元素
| 组件 | 设计要点 |
|---|---|
| Button | 5 种变体：primary（日金）/ secondary（风蓝边框）/ ghost / link / destructive |
| Card | 圆角 12px，阴影 0 1px 24px rgba(0,0,0,.4)，边 1px 半透明 |
| Tag/Chip | 圆角 999px，sm/md 两种尺寸，色彩对应分类（光伏/风电/储能/充电/灯杆） |
| Badge | 数字徽章：圆形或胶囊 |
| Tabs | 顶部下划线动效，键盘可达 |
| Accordion | 风险矩阵详情展开，键盘可达 |
| Dialog/Sheet | 移动端抽屉导航 |
| Tooltip | 数据来源悬浮 |
| Skeleton | 数据加载占位 |
| Stat | 大数字 + 标签 + 来源注释 |
| Timeline | 垂直/水平双形态 |

### 6.2 复合组件
| 组件 | 用途 |
|---|---|
| `<HeroCorridor />` | 首页 Hero：背景图 + 大标题 + 数据带 + CTA |
| `<KpiBand />` | 关键数字横条（4-6 个数字） |
| `<ScenarioToggle />` | 三档情景切换器，全局联动 |
| `<SubsystemCard />` | 子系统卡：图标 + 装机 + 描述 + 详情链接 |
| `<RiskMatrixHeatmap />` | 5×5 P×I 风险热力图 |
| `<EnergyFlowSankey />` | 5 层收益流向桑基 |
| `<CorridorMap />` | 60.777 km 走廊纵断面 + 节点标注 |
| `<FinanceChart />` | 25 年现金流 / IRR / 回收期组合图 |
| `<MilestoneTimeline />` | 13 节点项目里程碑 |
| `<ESGRadar />` | E/S/G 雷达 |
| `<DataSource />` | 来源标注小组件（脚注/Tooltip 双形态） |
| `<DownloadCenter />` | 投资者关系下载中心 |
| `<SectionDivider />` | 装饰分割条 |
| `<ScrollProgress />` | 顶部进度条 |

### 6.3 图标系统
- 主用 Lucide React 图标（轻量、统一线条）
- 自定义子系统图标（光伏板、风机、储能舱、充电桩、灯杆、变压站）作为 SVG 内联组件
- 图标尺寸：16/20/24/32/48 五档

---

## 7. 动画与微交互（Motion）

### 7.1 动画原则
- **目的性**：所有动画服务于信息层次或意义传递，不为炫而炫
- **节制**：duration 200—500ms 为主；进场动画错峰避免堆积
- **尊重无障碍**：`prefers-reduced-motion` 时关闭非必要动画

### 7.2 关键动效
| 场景 | 动效 |
|---|---|
| Hero 进场 | 文字渐入上移 + 数据条 stagger 进入 |
| 数字 count-up | 进入视口 IntersectionObserver 触发 |
| 卡片悬停 | translateY(-4px) + 阴影增强 |
| 图表绘制 | recharts 动画 800ms ease |
| 滚动渐显 | section 进入视口 fade + 上移 |
| 走廊地图 | K0→K60 路径动画绘制（SVG stroke-dashoffset） |
| 模式切换 | 主题色 transition 300ms |

### 7.3 库
- Framer Motion（页面进出 + 视口触发）
- CSS Transition（hover / focus 微交互）

---

## 8. 数据可视化设计规范（Visualization Standards）

### 8.1 图表库
- **Recharts**（主力）：柱、线、面、饼、雷达、桑基（自实现）
- **D3** 仅用于特殊（如 SVG 走廊纵断面）

### 8.2 配色规则
- **同图同序列同色**（光伏 → 日金、风电 → 风蓝、储能 → 紫、充电 → 绿、灯杆 → 银）
- 深色模式所有图表自动反色配色
- 风险等级配色：红 / 黄 / 绿三色，一致

### 8.3 必备元素
- 标题（含口径说明）
- 单位标注（兆瓦、亿元、千瓦时）
- 数据来源（图下方小字 / Tooltip 二选一）
- 可访问替代文本（aria-label + 隐藏 data table）
- 图例可点击切换序列

### 8.4 关键图表清单（10 个）
| # | 图表 | 类型 | 页面 |
|---|---|---|---|
| 1 | 三档情景对比（IRR/回收/LCOE） | 分组柱 | 投资与财务 |
| 2 | 25 年现金流 + 偿债备付率 | 组合图 | 投资与财务 |
| 3 | 5 层收益结构 | 桑基 | 数字孪生 |
| 4 | 投资构成 | 环形饼 | 投资与财务 |
| 5 | 6 段微地形风光资源 | 雷达 | 资源评估 |
| 6 | 24 项风险矩阵 | 热力图 5×5 | 风险管控 |
| 7 | ESG 三维评分 | 雷达 | 环境与社会 |
| 8 | 13 项里程碑 | 时间轴 | 项目里程碑 |
| 9 | G110 走廊纵断面 | 自定义 SVG | 走廊地图 |
| 10 | 单因素敏感性 | Tornado 横向柱 | 投资与财务 |

---

## 9. 页面布局规范（Page Layout）

### 9.1 通用模板
```
┌─────────────────────────────────────┐
│ [TopBar] 系统状态 / 语言切换 / 主题  │  44px 固定
├─────────────────────────────────────┤
│ [Header]  Logo  导航  CTA          │  72px 固定
├─────────────────────────────────────┤
│                                     │
│           [Page Hero]               │  屏高 60-80vh
│                                     │
├─────────────────────────────────────┤
│           [Section 1]               │
├─────────────────────────────────────┤
│           [Section 2]               │
├─────────────────────────────────────┤
│           ...                       │
├─────────────────────────────────────┤
│ [CTA Band]  下一步                  │
├─────────────────────────────────────┤
│ [Footer]  导航 / 联系 / 法律 / 备案  │
└─────────────────────────────────────┘
```

### 9.2 关键页面布局

#### 9.2.1 首页（Home）
1. Hero（全屏视频/图片背景 + 主题大字 + 6 个核心 KPI 横条）
2. 战略定位（5 维度卡片：国家/省/市/公路/行业）
3. 项目核心数字（10 个 stat 大屏）
4. 走廊全景（60.777 km SVG 纵断面）
5. 6 大子系统（子系统卡阵）
6. 财务亮点（三档情景对比 + CTA "查看完整财务"）
7. G110 协同（联合品牌区）
8. 环境与社会（25 年累计减排 CO₂ 710 万吨大字）
9. 新闻动态（最新 3 条）
10. 投资者关系 CTA（下载执行摘要）
11. Footer

#### 9.2.2 投资与财务页
1. Hero（关键财务大字 IRR 9.8% / 回收 6.1y / NPV 5.2 亿）
2. 三档情景切换器 + 联动图表
3. 投资构成饼图 + 详细表
4. 25 年现金流 + 偿债备付率
5. 单因素敏感性 Tornado
6. 0.8 年回收专章（醒目警示卡 + 6 项前置条件）
7. 国际对标
8. 下载完整财务模型 CTA

#### 9.2.3 工程方案
- 总览页：12 子工程网格 + 跳转
- 各子系统详情页：装机、设备选型、布置、施工、KPI

#### 9.2.4 风险管控
1. 风险全景图（24 项风险概览）
2. 5×5 热力图（缓释前 vs 缓释后切换）
3. 风险详情列表（手风琴：每项风险 → 缓释措施 → 残余等级）
4. 应急预案 13 项目录
5. 保险方案表

---

## 10. 技术架构（Technical Architecture）

### 10.1 技术栈
| 层 | 选型 | 理由 |
|---|---|---|
| 框架 | **Next.js 15**（App Router） | SSG / Server Components / 业内主流 |
| 输出 | `output: 'export'` 静态导出 | Netlify CDN 全球加速 |
| 语言 | **TypeScript 5.x** strict | 类型安全 |
| 样式 | **Tailwind CSS v4**（CSS-first） | OKLCH 原生支持 + JIT |
| UI 库 | shadcn/ui（按需复制，不锁版本） | Headless + 可控 |
| 图表 | **Recharts** 2.x + D3-shape | 声明式、易主题化 |
| 动画 | **Framer Motion** 11 | 业界标准 |
| 图标 | **Lucide React** + 自定义 SVG | 一致风格 |
| 字体 | next/font + 自托管子集化 | LCP 优化 |
| 内容 | MDX (新闻 / ESG 文章) | 富文本 + JSX |
| 校验 | Zod（数据/表单） | 运行时安全 |
| 测试 | Vitest + Testing Library | 关键组件 |
| 部署 | **Netlify** | 静态托管 + Forms |

### 10.2 目录结构
```
web/
├── app/
│   ├── layout.tsx              # 根布局
│   ├── page.tsx                # 首页
│   ├── about/page.tsx          # 项目概况
│   ├── scheme/                 # 工程方案
│   │   ├── page.tsx
│   │   ├── solar/page.tsx
│   │   ├── wind/page.tsx
│   │   ├── storage/page.tsx
│   │   ├── charging/page.tsx
│   │   ├── lighting/page.tsx
│   │   └── grid-tie/page.tsx
│   ├── resources/page.tsx      # 资源评估
│   ├── grid/page.tsx           # 接入与消纳
│   ├── economics/page.tsx      # 投资与财务
│   ├── synergy/page.tsx        # G110 协同
│   ├── digital-twin/page.tsx   # 数字孪生
│   ├── esg/page.tsx            # 环境与社会
│   ├── risk/page.tsx           # 风险管控
│   ├── timeline/page.tsx       # 项目里程碑
│   ├── corridor/page.tsx       # 走廊地图
│   ├── news/                   # 新闻
│   │   ├── page.tsx
│   │   └── [slug]/page.tsx
│   ├── investors/page.tsx      # 投资者关系
│   ├── contact/page.tsx        # 联系
│   ├── globals.css             # Tailwind v4 主题
│   ├── sitemap.ts
│   └── robots.ts
├── components/
│   ├── layout/
│   │   ├── header.tsx
│   │   ├── footer.tsx
│   │   ├── nav.tsx
│   │   └── topbar.tsx
│   ├── ui/                     # 基础元素（shadcn 风格）
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── tabs.tsx
│   │   ├── badge.tsx
│   │   ├── stat.tsx
│   │   ├── tag.tsx
│   │   └── ...
│   ├── visuals/                # 数据可视化
│   │   ├── scenario-toggle.tsx
│   │   ├── finance-charts.tsx
│   │   ├── risk-heatmap.tsx
│   │   ├── esg-radar.tsx
│   │   ├── milestone-timeline.tsx
│   │   ├── corridor-svg.tsx
│   │   ├── revenue-sankey.tsx
│   │   ├── investment-pie.tsx
│   │   ├── resource-radar.tsx
│   │   └── tornado-chart.tsx
│   ├── sections/               # 页面级 Section
│   │   ├── hero-corridor.tsx
│   │   ├── kpi-band.tsx
│   │   ├── strategic-positioning.tsx
│   │   ├── subsystem-grid.tsx
│   │   └── ...
│   ├── icons/                  # 业务图标 SVG
│   │   ├── solar.tsx
│   │   ├── wind.tsx
│   │   ├── storage.tsx
│   │   ├── charge.tsx
│   │   ├── lamp.tsx
│   │   └── grid.tsx
│   └── common/
│       ├── data-source.tsx
│       └── count-up.tsx
├── lib/
│   ├── data/
│   │   ├── project.ts          # 核心物理/装机
│   │   ├── financials.ts       # 三档情景 / 投资 / 现金流
│   │   ├── resources.ts        # 风光资源
│   │   ├── grid.ts             # 接入与消纳
│   │   ├── subsystems.ts       # 6 子系统详情
│   │   ├── risks.ts            # 24 项风险
│   │   ├── esg.ts              # ESG / 减排
│   │   ├── milestones.ts       # 13 节点
│   │   ├── synergy.ts          # G110 协同
│   │   ├── digital-twin.ts     # 数字孪生
│   │   ├── revenue.ts          # 5 层收益
│   │   └── corridor.ts         # 6 段微地形
│   ├── utils.ts                # cn / format
│   ├── format.ts               # 数字 / 货币 / 单位
│   └── seo.ts                  # 元数据生成
├── public/
│   ├── images/
│   │   ├── hero-corridor.webp
│   │   ├── solar-array.webp
│   │   ├── wind-vertical.webp
│   │   └── ...
│   ├── og-image.png
│   ├── favicon.ico
│   └── downloads/
│       └── executive-summary.pdf
├── content/
│   └── news/
│       └── *.mdx
├── tailwind.config.ts          (v4 模式下可选)
├── next.config.mjs
├── package.json
├── tsconfig.json
├── netlify.toml
└── README.md
```

### 10.3 Next.js 配置要点
```ts
// next.config.mjs
output: 'export',
images: { unoptimized: true },     // 静态导出兼容
trailingSlash: true,                // Netlify 兼容
experimental: { typedRoutes: true } // 路由类型安全
```

### 10.4 Netlify 配置
```toml
[build]
  command = "npm run build"
  publish = "out"

[build.environment]
  NODE_VERSION = "20"

[[headers]]
  for = "/*"
  [headers.values]
    X-Frame-Options = "DENY"
    X-Content-Type-Options = "nosniff"
    Referrer-Policy = "strict-origin-when-cross-origin"
    Permissions-Policy = "camera=(), microphone=(), geolocation=()"

[[headers]]
  for = "/_next/static/*"
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"
```

---

## 11. 数据层设计（Data Layer）

### 11.1 数据治理
- 所有数字以 TypeScript `as const` 定义在 `lib/data/`
- 单位统一：MWp / MWh / 万元 / 亿元 / 元/kWh / kWh / 吨 / km / 米
- 每个常量带 JSDoc：`@source 可研 §X.X.X`
- 派生数据通过纯函数计算（不复制原始数据）

### 11.2 类型示例
```ts
export interface ScenarioFinancials {
  readonly id: 'baseline' | 'aggressive' | 'extreme';
  readonly label: string;
  readonly investment: number;        // 万元
  readonly revenue: number;           // 万元/年
  readonly cost: number;              // 万元/年
  readonly preTaxProfit: number;      // 万元/年
  readonly projectIRR: number;        // %
  readonly equityIRR: number;         // %
  readonly paybackYears: number;
  readonly lcoe: number;              // 元/kWh
  readonly npv25y8pct: number;        // 万元
  readonly minDSCR: number;
  readonly source: string;            // 可研引用
}
```

---

## 12. 可访问性（Accessibility）

| 要点 | 实施 |
|---|---|
| 颜色对比度 | 文字与背景 ≥ 4.5:1（大字 ≥ 3:1） |
| 焦点环 | `focus-visible` 强环 2px 日金 |
| 键盘 | Tab/Shift+Tab/Enter/ESC 全覆盖 |
| ARIA | landmark 角色、live region（数字动效）、aria-label |
| 替代文本 | 所有图片 alt；图表配 data table |
| 屏幕阅读 | 测试 NVDA / VoiceOver |
| 减弱动效 | `prefers-reduced-motion: reduce` 关动画 |
| 跳转链接 | "跳到主内容" |

---

## 13. SEO 与元数据

- 每个页面唯一 `title` + `description` + `canonical`
- 结构化数据：`Organization`, `BreadcrumbList`, `Article`（新闻），`FAQPage`（如适用）
- 站点地图自动生成 `sitemap.xml`
- `robots.txt` 允许全部，标注 `Sitemap`
- OG 图片：1200×630 项目品牌标准图
- Twitter Card：`summary_large_image`

---

## 14. 性能预算（Performance Budget）

| 指标 | 预算 |
|---|---|
| LCP | ≤ 2.0s（4G） |
| INP | ≤ 200ms |
| CLS | ≤ 0.05 |
| 单页 JS | ≤ 180 KB gzip |
| 单页 CSS | ≤ 30 KB gzip |
| 单页字体 | ≤ 80 KB（子集化） |
| 单图 | ≤ 200 KB（WebP/AVIF） |
| Lighthouse | Perf/A11y/BP/SEO ≥ 95 |

---

## 15. 国际化策略
- 默认 zh-CN
- `lib/i18n.ts` 字典；首次仅维护 zh-CN，预留 en-US key
- URL 结构：根目录默认 zh，未来 `/en/*` 切换

---

## 16. 内容工作流（Content Workflow）

| 内容类型 | 来源 | 维护方式 |
|---|---|---|
| 核心数字 | 可研报告 V2.0 | TS 文件锁定 |
| 新闻动态 | 业主项目部 | MDX 文件入库 |
| 政策摘要 | 国务院 / 发改委 / 能源局 | 静态文本 |
| 下载文件 | 业主项目部 | `public/downloads/` |
| 图片 | AI 生成 / 摄影 / 公开素材 | `public/images/` |

---

## 17. 设计验收清单（Design Review Checklist）

- [ ] 所有页面遵循色板与字号规范
- [ ] 所有数字带来源标注
- [ ] 所有图表有标题、单位、图例、来源
- [ ] 所有交互有键盘可达
- [ ] 所有图片有 alt
- [ ] 所有链接 hover/focus 状态
- [ ] 移动端 375px 至 4K 全断点验证
- [ ] 暗色 / 浅色模式都已校对
- [ ] 减弱动效模式可用
- [ ] 文案无错别字 / 标点统一

---

## 18. 文档变更
| 版本 | 日期 | 变更 |
|---|---|---|
| v1.0 | 2026-04-19 | 初版 |
