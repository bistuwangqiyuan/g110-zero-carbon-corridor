import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Download, Monitor } from 'lucide-react';
import { HeroCorridor } from '@/components/sections/hero-corridor';
import { EnergyImageMosaic } from '@/components/sections/energy-image-mosaic';
import { PositioningGrid } from '@/components/sections/positioning-grid';
import { SubsystemGrid } from '@/components/sections/subsystem-grid';
import { Section } from '@/components/common/section';
import { Stat } from '@/components/common/stat';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CountUp } from '@/components/common/count-up';
import { CorridorSVG } from '@/components/visuals/corridor-svg';
import { ScenarioComparison } from '@/components/visuals/scenario-comparison';
import { RevenueStack } from '@/components/visuals/revenue-stack';
import { synergyTotal, synergyValue } from '@/lib/data/synergy';
import { emissionReduction, esgScores, unSdgs } from '@/lib/data/esg';
import { project } from '@/lib/data/project';

export const metadata: Metadata = {
  title: '项目门户 · 战略定位 · 核心数字 · 子系统 · 财务',
  description:
    'G110 零碳走廊项目门户：战略五维定位 · 12 项核心数字 · 6 大子系统 · 三档财务情景 · G110 协同 · ESG 全景。',
};

export default function OverviewPage() {
  return (
    <>
      <div className="border-b border-white/5 bg-corridor-night/40">
        <div className="container-default flex flex-wrap items-center justify-between gap-3 py-3 text-xs text-ink-300">
          <p className="font-mono uppercase tracking-[0.18em]">
            项目门户 · Project Portal
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full border border-solar-gold/30 bg-solar-gold/10 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-solar-gold transition-colors hover:bg-solar-gold/20"
          >
            <Monitor className="size-3.5" />
            返回大屏
          </Link>
        </div>
      </div>

      <HeroCorridor />

      <EnergyImageMosaic />

      <Section
        eyebrow="战略定位 · 五维"
        title="国家级 · 京津冀 · 张家口 · 公路级 · 行业级"
        description="本项目同时承担五个层级的战略使命：从国家'交能融合'示范到行业'路衍式'首创，每一层都对应明确的政策依据、数据指标与社会价值。"
      >
        <PositioningGrid />
        <div className="mt-10 flex flex-wrap items-center gap-2">
          <span className="text-xs uppercase tracking-[0.18em] text-ink-300">政策依据</span>
          {project.policyAlignment.map((p) => (
            <Badge key={p.title} tone={p.highlight ? 'gold' : 'muted'}>
              {p.title} · {p.date}
            </Badge>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="项目核心数字 · Single Source of Truth"
        title="一组数字定义这条 60.777 公里走廊"
        description="所有数字均带来源标注、可追溯至《可行性研究报告 V2.0》对应章节；对外披露口径采用基准情景。"
      >
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
          <Stat
            label="走廊长度"
            value={<CountUp end={60.777} decimals={3} />}
            unit="km"
            detail={`路基 ${project.corridor.subgradeKm} km · 桥隧 ${project.corridor.bridgeTunnelKm} km`}
            source="可研 §0.4.1"
            accent="gold"
          />
          <Stat
            label="总并网装机"
            value={<CountUp end={198} />}
            unit="MW"
            detail="光伏 80 + 风电 100 + 储能 18"
            source="可研 §0.2"
            accent="cyan"
          />
          <Stat
            label="动态总投资"
            value={<CountUp end={7.11} decimals={2} />}
            unit="亿元"
            detail="3.59 元/瓦 · 静态 6.77 亿"
            source="可研 §0.4.3 / §8.3"
            accent="gold"
          />
          <Stat
            label="项目税后 IRR"
            value={<CountUp end={9.8} decimals={1} suffix="%" />}
            detail="基准情景 · 行业前 30%"
            source="可研 §9.4.2"
            accent="green"
          />
          <Stat
            label="资本金 IRR"
            value={<CountUp end={15.2} decimals={1} suffix="%" />}
            detail="基准 · 25% 资本金 · 75% 债务"
            source="可研 §9.4.2"
            accent="green"
          />
          <Stat
            label="动态回收期"
            value={<CountUp end={6.1} decimals={1} />}
            unit="年"
            detail="基准情景 · 资本金 4.7 年"
            source="可研 §9.4.2"
            accent="violet"
          />
          <Stat
            label="综合 LCOE"
            value={<CountUp end={0.21} decimals={2} />}
            unit="元/kWh"
            detail="国际对标 0.31 / 国内 0.27"
            source="可研 §9.4.2 / §9.8"
            accent="cyan"
          />
          <Stat
            label="25 年累计 NPV"
            value={<CountUp end={5.20} decimals={2} />}
            unit="亿元 @8%"
            detail="净利累计 13.0 亿"
            source="可研 §9.4.2"
            accent="gold"
          />
          <Stat
            label="年发电量"
            value={<CountUp end={4.05} decimals={2} />}
            unit="亿千瓦时"
            detail="光伏 1.25 + 风电 2.80"
            source="可研 §0.4.2"
            accent="cyan"
          />
          <Stat
            label="年减排 CO₂"
            value={<CountUp end={28.4} decimals={1} />}
            unit="万吨"
            detail="25 年累计 710 万吨"
            source="可研 §0.4.4 / §10.5"
            accent="green"
          />
          <Stat
            label="计划并网"
            value="2028"
            unit="-09"
            detail="特许经营 25 年至 2053-09"
            source="可研 §0.2 / §1.3"
            accent="violet"
          />
          <Stat
            label="ESG 评级"
            value={esgScores.rating}
            detail="对标 IFC / UN PRI / GRI G4"
            source="可研 §0.4.4"
            accent="silver"
          />
        </div>
      </Section>

      <Section
        eyebrow="走廊全景 · K0 → K60.777"
        title="6 段微地形 · 7 类节点"
        description="按地形地貌、桥隧比例、生态敏感性，走廊划分为 6 段；其上分布 5 测风塔、3 辐照站、2 升压站、5 充换电站、200 智慧灯杆与 12 子工程。"
      >
        <div className="surface-raised p-5 sm:p-7">
          <CorridorSVG height={260} />
        </div>
      </Section>

      <Section
        eyebrow="工程方案 · 6 大子系统 · 12 子工程"
        title="路 · 光 · 风 · 储 · 充 · 网 · 算"
        description="整个电站不是 6 个独立项目的拼装，而是依附 G110 公路本体、依附路衍设施屋顶、依附飞地小型场地的'路衍式系统'。每一个子系统都和 G110 主体工程发生物理或运营协同。"
      >
        <SubsystemGrid />
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild variant="outline" size="md">
            <Link href="/scheme/">
              查看 12 子工程总览
              <ArrowRight className="size-4" />
            </Link>
          </Button>
          <Button asChild variant="ghost" size="md">
            <Link href="/digital-twin/">数字孪生平台 →</Link>
          </Button>
        </div>
      </Section>

      <Section
        id="finance"
        eyebrow="投资与财务 · 三档情景"
        title="基准对外 · 激进内部 · 极限决策"
        description="完全独立测算，不引用 G110 特许经营财务模型。基准情景作为对外披露口径；激进/极限情景仅作业主内部参考与决策清单，不构成对外承诺。"
      >
        <ScenarioComparison />
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild variant="primary" size="md">
            <Link href="/economics/">
              完整财务方案 + 0.8 年专章
              <ArrowRight className="size-4" />
            </Link>
          </Button>
          <Button asChild variant="secondary" size="md">
            <Link href="/investors/#downloads">
              <Download className="size-4" />
              基准情景执行摘要
            </Link>
          </Button>
        </div>
      </Section>

      <Section
        eyebrow="数字孪生 · 多元收益"
        title="5 层收益结构 · 25 年穿越商业周期"
        description="第 1 层电力售电是基础盘，第 2-5 层分别为充电、碳资产、辅助服务、5G/广告/数据增值收入，构筑抗政策与抗市场波动的复合收益基座。"
      >
        <div className="surface-raised p-5 sm:p-7">
          <RevenueStack height={320} />
        </div>
      </Section>

      <Section
        eyebrow="G110 协同 · 联合品牌"
        title={`与 G110 主体工程 25 年协同价值 ${synergyTotal.rangeLow} - ${synergyTotal.rangeHigh} 亿元`}
        description="电站不是 G110 的'附庸'，而是与 G110 共同打造'零碳走廊'国家级品牌的双主体共建项目。协同价值通过 7 项可量化路径 25 年累计实现。"
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {synergyValue.map((v) => (
            <div key={v.item} className="surface flex flex-col gap-2 p-5">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-base text-white">{v.item}</h3>
                <span
                  className="rounded-full px-2.5 py-0.5 text-xs font-mono"
                  style={{ background: `${v.color}1F`, color: v.color }}
                >
                  {v.valueRange}
                </span>
              </div>
              <p className="text-sm leading-6 text-ink-200">{v.detail}</p>
            </div>
          ))}
        </div>
        <div className="mt-8">
          <Button asChild variant="outline" size="md">
            <Link href="/synergy/">
              13 项合作协议 + 协同价值详解
              <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>
      </Section>

      <Section
        eyebrow="环境与社会 · ESG"
        title="25 年累计减排 CO₂ 710 万吨"
        description="对标 IFC、UN PRI、GRI G4、UN SDG，全面披露环境、社会、治理三维度成效。"
      >
        <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            <Stat
              label="年减排 CO₂"
              value={<CountUp end={emissionReduction.annual.co2 / 10_000} decimals={1} />}
              unit="万吨"
              accent="green"
              source="可研 §10.5"
            />
            <Stat
              label="25 年累计 CO₂"
              value={<CountUp end={emissionReduction.lifecycle25y.co2 / 10_000} decimals={0} />}
              unit="万吨"
              accent="green"
              source="可研 §10.5"
            />
            <Stat
              label="年节约标煤"
              value={<CountUp end={emissionReduction.annual.coal / 10_000} decimals={1} />}
              unit="万吨"
              accent="cyan"
              source="可研 §10.5"
            />
            <Stat
              label="年节约用水"
              value={<CountUp end={emissionReduction.annual.water / 10_000} decimals={0} />}
              unit="万吨"
              accent="cyan"
              source="可研 §10.5"
            />
            <Stat
              label="等效造林"
              value={<CountUp end={emissionReduction.lifecycle25y.forestEquivalent} />}
              unit="公顷"
              accent="green"
              source="25 年累计"
            />
            <Stat
              label="ESG 评级"
              value={esgScores.rating}
              detail="E92 · S88 · G90"
              accent="gold"
              source="内部初评 + 三方对标"
            />
          </div>
          <div className="surface-raised flex flex-col gap-4 p-5">
            <h3 className="font-display text-lg text-white">UN SDG 对应</h3>
            <ul className="space-y-2.5 text-sm">
              {unSdgs.map((s) => (
                <li key={s.id} className="flex items-start gap-3">
                  <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-md bg-charge-green/15 font-mono text-xs text-charge-green">
                    {s.id}
                  </span>
                  <span>
                    <span className="text-white">{s.name}</span>
                    <span className="ml-2 text-ink-300">{s.tag}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section paddingY="tight">
        <div className="surface-raised relative overflow-hidden p-8 sm:p-12">
          <div className="absolute inset-0 bg-corridor-hero opacity-40" aria-hidden />
          <div className="relative grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-center">
            <div>
              <p className="eyebrow">投资者关系 · Investor Relations</p>
              <h2 className="mt-3 font-display text-display-md font-medium text-white">
                银行、产业资本、地方引导基金欢迎接洽
              </h2>
              <p className="mt-3 max-w-2xl text-ink-200">
                总投资 7.11 亿元，资本金 1.78 亿元，债务 4.27 亿元（国开行 / 农发行 / 兴业绿色信贷
                / 绿色债券一期）。基准情景项目 IRR 9.8%、资本金 IRR 15.2%、动态回收 6.1 年、最低
                偿债备付率 1.42。可提供完整财务模型、技术规格书、协议清单与 ESG 报告。
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <Button asChild variant="primary" size="lg">
                <Link href="/investors/">
                  投资者关系
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/contact/">联系项目部</Link>
              </Button>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
