# Implementation Tasks

> 项目：G110 零碳走廊电站官网 · 实施任务清单
> 版本：v1.0 · 2026-04-19
> 上游：requirements.md · design.md

---

## Sprint Overview

| Sprint | 主题 | 目标 |
|---|---|---|
| S0 | 项目骨架 | Next.js 15 + Tailwind v4 + 主题系统 |
| S1 | 数据层 + 通用 UI | lib/data 全 + 基础组件 |
| S2 | 全局 Layout + Hero | Header/Footer/Hero |
| S3 | 信息内容页 | About / Scheme / Resources / Grid / Synergy / Digital-twin / ESG / Risk / Timeline / Investors |
| S4 | 视觉资产生成与集成 | Hero / 子系统 / 图标 |
| S5 | 优化与部署 | SEO / 性能 / Netlify |

---

## T-S0  项目骨架（Sprint 0）

| ID | 任务 | DoD |
|---|---|---|
| S0-1 | `npm create next-app` 初始化（TS / App Router / Tailwind） | `npm run dev` 可启动 |
| S0-2 | 配置 `next.config.mjs`（output: export, trailingSlash, unoptimized images） | 静态导出可成功 |
| S0-3 | 配置 `tsconfig.json` strict + paths | 无类型错误 |
| S0-4 | 安装依赖：framer-motion, recharts, lucide-react, clsx, tailwind-merge, class-variance-authority | package.json 锁定 |
| S0-5 | Tailwind v4 主题：`globals.css` 中定义 OKLCH 色板、字体、间距 | 暗/浅模式切换可用 |
| S0-6 | `lib/utils.ts`：cn / formatNumber / formatCurrency / formatPercent | 单元测试 4 通过 |
| S0-7 | `app/layout.tsx` 根布局：字体注入、metadata 默认、theme-color | Root html 正确渲染 |
| S0-8 | `netlify.toml` 配置 | 通过 `netlify build` 校验 |
| S0-9 | README 项目说明 | 可启动 / 可构建 / 可部署 |

---

## T-S1  数据层 + 通用 UI

### T-S1.1 数据层
| ID | 任务 |
|---|---|
| S1.1-1 | `lib/data/project.ts`：项目身份、走廊、装机、时间轴 |
| S1.1-2 | `lib/data/financials.ts`：三档情景、投资构成、25 年现金流、敏感性 |
| S1.1-3 | `lib/data/resources.ts`：5 测风塔、3 辐照站、6 段微地形 |
| S1.1-4 | `lib/data/subsystems.ts`：6 大子系统详情（光伏 4 子项、风电 2 子项等） |
| S1.1-5 | `lib/data/grid.ts`：接入站、消纳路径、SCC 校核 |
| S1.1-6 | `lib/data/synergy.ts`：与 G110 协同价值、13 项协议 |
| S1.1-7 | `lib/data/digital-twin.ts`：4 层架构、7 模块、5 层收益 |
| S1.1-8 | `lib/data/esg.ts`：减排、ESG 评分、UN SDG 对标 |
| S1.1-9 | `lib/data/risks.ts`：24 项风险（缓释前/后） |
| S1.1-10 | `lib/data/milestones.ts`：13 节点 + 25 年特许期 |
| S1.1-11 | `lib/data/revenue.ts`：5 层收益数据 |
| S1.1-12 | `lib/data/corridor.ts`：6 段微地形 + 节点位置 |

### T-S1.2 通用 UI
| ID | 任务 |
|---|---|
| S1.2-1 | `components/ui/button.tsx`（5 变体） |
| S1.2-2 | `components/ui/card.tsx` + `card-header/title/content` |
| S1.2-3 | `components/ui/badge.tsx` + `tag.tsx` |
| S1.2-4 | `components/ui/tabs.tsx`（无障碍） |
| S1.2-5 | `components/ui/accordion.tsx` |
| S1.2-6 | `components/ui/stat.tsx`（大数字 + 标签 + 来源） |
| S1.2-7 | `components/common/count-up.tsx`（视口触发） |
| S1.2-8 | `components/common/data-source.tsx`（脚注 / Tooltip） |
| S1.2-9 | `components/common/section.tsx`（标题/副标题/装饰） |
| S1.2-10 | `components/common/scroll-progress.tsx` |
| S1.2-11 | `components/icons/*.tsx`（光伏/风电/储能/充电/灯杆/电网） |

---

## T-S2  全局 Layout + Hero

| ID | 任务 |
|---|---|
| S2-1 | `components/layout/topbar.tsx`：顶部状态条 |
| S2-2 | `components/layout/header.tsx`：Logo + 主导航（含下拉） + CTA |
| S2-3 | `components/layout/nav-mobile.tsx`：移动端抽屉 |
| S2-4 | `components/layout/footer.tsx`：4 列导航 + 法律 + 备案 + Logo |
| S2-5 | `components/sections/hero-corridor.tsx`：首页 Hero |
| S2-6 | `components/sections/kpi-band.tsx`：6 KPI 横条 |

---

## T-S3  信息内容页

| ID | 页面 | 关键 Section |
|---|---|---|
| S3-1 | `app/page.tsx` 首页 | Hero · KPI · 战略定位 · 核心数字 · 走廊全景 · 6 子系统 · 财务 · G110 · ESG · CTA |
| S3-2 | `app/about/page.tsx` | 项目概况 · 战略定位 · 区位 · 边界 · 必要性 |
| S3-3 | `app/scheme/page.tsx` | 12 子工程总览 |
| S3-4 | `app/scheme/solar/page.tsx` | 光伏 80MWp（4 子项） |
| S3-5 | `app/scheme/wind/page.tsx` | 风电 100MW（垂直轴 + 水平轴） |
| S3-6 | `app/scheme/storage/page.tsx` | 储能 18MW/36MWh |
| S3-7 | `app/scheme/charging/page.tsx` | 充换电 5MW（5 站） |
| S3-8 | `app/scheme/lighting/page.tsx` | 智慧灯杆 200 套 |
| S3-9 | `app/scheme/grid-tie/page.tsx` | 升压并网 110kV × 2 |
| S3-10 | `app/resources/page.tsx` | 风光资源 + 6 段微地形 |
| S3-11 | `app/grid/page.tsx` | 接入与消纳 |
| S3-12 | `app/economics/page.tsx` | 投资 · 财务 · 三档情景 · 敏感性 · 0.8 年专章 |
| S3-13 | `app/synergy/page.tsx` | G110 协同 · 13 项协议 · 联合品牌 |
| S3-14 | `app/digital-twin/page.tsx` | 4 层架构 · 7 模块 · 5 层收益 |
| S3-15 | `app/esg/page.tsx` | 减排 · ESG · UN SDG · 国际对标 |
| S3-16 | `app/risk/page.tsx` | 24 项风险矩阵 + 缓释 + 预案 + 保险 |
| S3-17 | `app/timeline/page.tsx` | 13 节点 + 25 年特许期 |
| S3-18 | `app/corridor/page.tsx` | 走廊地图 60.777 km + 节点 |
| S3-19 | `app/news/page.tsx` + `[slug]/page.tsx` | 新闻列表 + 详情 |
| S3-20 | `app/investors/page.tsx` | 投资者关系 + 下载中心 |
| S3-21 | `app/contact/page.tsx` | 联系（Netlify Forms） |

---

## T-S4  视觉资产生成与集成

| ID | 任务 | 备注 |
|---|---|---|
| S4-1 | 生成 Hero 主图：黄昏 G110 走廊 + 风光储电站全景 | WebP, 1920×1080 |
| S4-2 | 生成光伏路基边坡场景图 | WebP, 1600×900 |
| S4-3 | 生成复合垂直轴风机场景图 | WebP, 1600×900 |
| S4-4 | 生成储能舱场景图 | WebP, 1200×800 |
| S4-5 | 生成服务区光伏车棚 + 充电站场景图 | WebP, 1600×900 |
| S4-6 | 生成数字孪生大屏概念图 | WebP, 1600×900 |
| S4-7 | 生成 OG 1200×630 | PNG |
| S4-8 | 设计 Logo SVG（同心圆 + G110） | SVG |
| S4-9 | 设计 favicon | ICO + SVG |

---

## T-S5  数据可视化（独立 Sprint，跨页面共用）

| ID | 任务 |
|---|---|
| V-1 | `<ScenarioToggle />` 三档情景全局 store |
| V-2 | `<FinanceBars />` IRR/回收/LCOE 分组柱（Recharts） |
| V-3 | `<CashflowChart />` 25 年现金流 + DSCR 双轴（Recharts） |
| V-4 | `<InvestmentDonut />` 投资构成环形（Recharts） |
| V-5 | `<RevenueSankey />` 5 层收益自实现 SVG（D3-shape） |
| V-6 | `<ResourceRadar />` 6 段微地形（Recharts） |
| V-7 | `<RiskHeatmap />` 5×5 风险热力（自定义 grid） |
| V-8 | `<ESGRadar />` E/S/G 雷达（Recharts） |
| V-9 | `<MilestoneTimeline />` 13 节点（自定义 SVG/Flex） |
| V-10 | `<CorridorSVG />` 60.777 km 纵断面（自定义 SVG） |
| V-11 | `<TornadoChart />` 单因素敏感性（Recharts 横向） |

---

## T-S6  优化与部署

| ID | 任务 | DoD |
|---|---|---|
| S6-1 | next/font 字体子集化（思源宋体/Inter） | 字体 ≤ 80KB |
| S6-2 | 图片 AVIF/WebP 双格式 + srcset | 单图 ≤ 200KB |
| S6-3 | `app/sitemap.ts` 自动生成 | sitemap.xml 可访问 |
| S6-4 | `app/robots.ts` 配置 | robots.txt 可访问 |
| S6-5 | 全局 metadata + OG | 验证 Twitter / FB 卡 |
| S6-6 | 结构化数据 JSON-LD | rich result 测试通过 |
| S6-7 | Lighthouse 跑分 4 项 ≥ 95 | 通过 |
| S6-8 | a11y 自动 (axe-core) + 手动 | 0 critical |
| S6-9 | Netlify 部署 | 上线 URL |
| S6-10 | 自定义域名 + HTTPS（如有） | 可选 |
| S6-11 | 备案号 + ICP（中国大陆） | 页脚展示 |

---

## 任务跟踪

> 实施过程中按本清单顺序推进，每完成一项更新 status；最终交付 v1.0 上线。

| 总任务数 | 已完成 | 进行中 | 未开始 |
|---|---|---|---|
| 95 | 0 | 0 | 95 |
