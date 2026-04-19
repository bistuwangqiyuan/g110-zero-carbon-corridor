import type { Metadata } from 'next';
import Link from 'next/link';
import { Section } from '@/components/common/section';
import { Stat } from '@/components/common/stat';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Download } from 'lucide-react';
import { ScenarioComparison } from '@/components/visuals/scenario-comparison';
import { CashflowChart } from '@/components/visuals/cashflow-chart';
import { SensitivityTornado } from '@/components/visuals/sensitivity-tornado';
import { InvestmentDonut } from '@/components/visuals/investment-donut';
import {
  scenarios,
  investmentBreakdown,
  financing,
  equityComposition,
  sensitivity,
  internationalBenchmark,
  payback08yPreconditions,
  payback08ySolarUnit,
  unitInvestmentMetrics,
} from '@/lib/data/financials';
import { economicsBanner } from '@/lib/data/site-media';
import { StockPhotoBanner } from '@/components/common/stock-photo-banner';

export const metadata: Metadata = {
  title: '投资与财务 · 三档情景 · 0.8 年专章',
  description:
    '动态投资 7.11 亿元，三档情景：基准（IRR 9.8%/回收 6.1 年）、激进（12.5%/5.1 年）、极限（15.4%/4.3 年）；含 0.8 年回收专章 6 项前置条件。',
};

export default function EconomicsPage() {
  return (
    <>
      <Section
        eyebrow="投资与财务 · 三档情景"
        title="基准对外 · 激进内部 · 极限决策"
        description="完全独立测算，不引用 G110 特许经营财务模型。基准情景作为对外披露口径，激进/极限仅作业主内部参考与决策清单，不构成对外承诺。"
        paddingY="tight"
      >
        <StockPhotoBanner photo={economicsBanner} className="mb-8" aspectClassName="aspect-[16/9]" />
        <ScenarioComparison />
      </Section>

      <Section
        eyebrow="单位指标 · Unit Metrics"
        title="综合单位投资 3.59 元/瓦 · 行业前 10%"
      >
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {unitInvestmentMetrics.map((u) => (
            <Stat key={u.label} label={u.label} value={u.value} detail={u.detail} accent="gold" />
          ))}
        </div>
      </Section>

      <Section
        eyebrow="投资构成 · 71,099 万元"
        title="按子系统投资分布"
        description="光伏 + 风电 + 储能 + 升压并网占比 84%；其他费用、预备费、建设期利息合计 17%。"
      >
        <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
          <div className="surface-raised p-5">
            <InvestmentDonut height={320} />
          </div>
          <div className="overflow-x-auto rounded-2xl border border-white/10">
            <table className="w-full text-sm">
              <thead className="bg-white/5 text-xs uppercase tracking-[0.15em] text-ink-300">
                <tr>
                  <th className="p-3 text-left">类别</th>
                  <th className="p-3 text-right">金额（万元）</th>
                  <th className="p-3 text-right">占比</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 font-mono text-xs">
                {investmentBreakdown.map((b) => (
                  <tr key={b.id}>
                    <td className="p-3" style={{ color: b.color }}>● <span className="text-white ml-1">{b.label}</span></td>
                    <td className="p-3 text-right text-white">{b.amountWan.toLocaleString()}</td>
                    <td className="p-3 text-right text-ink-200">{b.share}%</td>
                  </tr>
                ))}
              </tbody>
              <tfoot className="bg-white/[0.03] font-mono text-xs">
                <tr>
                  <td className="p-3 text-ink-200">子系统口径合计</td>
                  <td className="p-3 text-right text-ink-200">76,496</td>
                  <td className="p-3 text-right text-ink-200">100%</td>
                </tr>
                <tr>
                  <td className="p-3 text-solar-gold">动态总投资（定稿口径）</td>
                  <td className="p-3 text-right text-solar-gold">71,099</td>
                  <td className="p-3 text-right text-solar-gold">7.11 亿元</td>
                </tr>
              </tfoot>
            </table>
            <p className="data-source m-3 mt-2 text-[10.5px] leading-5 text-ink-300">
              口径说明：8.3.9 子系统汇总 76,496 万元（含子系统设备 + 其他费用 + 预备费 + 利息）含
              "逆变器、电缆"等在 8.2.1 总表与光伏子系统的重复体现；可研以
              <span className="text-solar-gold"> 71,099 万元 </span>
              为最终对外口径，下游章节、IRR/DSCR 测算、本站 KPI 卡均统一采用此值。
            </p>
          </div>
        </div>
      </Section>

      <Section
        eyebrow="资金筹措"
        title="资本金 25% + 银团贷款 60% + 绿色债 10% + 厂家融资 5%"
      >
        <div className="overflow-x-auto rounded-2xl border border-white/10">
          <table className="w-full text-sm">
            <thead className="bg-white/5 text-xs uppercase tracking-[0.15em] text-ink-300">
              <tr>
                <th className="p-3 text-left">资金来源</th>
                <th className="p-3 text-right">占比</th>
                <th className="p-3 text-right">金额（万元）</th>
                <th className="p-3 text-left">期限</th>
                <th className="p-3 text-right">利率</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {financing.map((f) => (
                <tr key={f.source} className="hover:bg-white/[0.02]">
                  <td className="p-3 font-display text-white">{f.source}</td>
                  <td className="p-3 text-right font-mono text-solar-gold">{f.shareLabel}</td>
                  <td className="p-3 text-right font-mono text-white">{f.amountWan.toLocaleString()}</td>
                  <td className="p-3 text-ink-200">{f.term}</td>
                  <td className="p-3 text-right font-mono text-charge-green">{f.rate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-6">
          <h3 className="font-display text-lg text-white mb-3">资本金构成</h3>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {equityComposition.map((e) => (
              <div key={e.holder} className="surface flex flex-col gap-2 p-4">
                <p className="text-xs text-ink-300">{e.holder}</p>
                <div className="flex items-baseline justify-between">
                  <span className="font-display text-2xl text-white">{e.share}%</span>
                  <span className="font-mono text-sm text-solar-gold">{e.amountWan.toLocaleString()} 万</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section
        eyebrow="25 年现金流 · 基准情景"
        title="经营现金流 + 偿债备付率 DSCR"
        description="3 年建设期 (2026-2028) + 25 年运营期 (2028-2053)；最低 DSCR 1.42（2032 年），银行 1.30 准入门槛轻松通过。"
      >
        <div className="surface-raised p-5 sm:p-7">
          <CashflowChart height={360} />
        </div>
      </Section>

      <Section
        eyebrow="单因素敏感性 · 龙卷风图"
        title="基准 IRR 9.8% 上下波动 ±20% 因素冲击"
        description="电价与利用小时弹性最大（1.18），运营成本弹性最低（-0.20）。综合 EPC 安全边际 +25%。"
      >
        <div className="surface-raised p-5 sm:p-7">
          <SensitivityTornado height={320} />
        </div>
        <div className="mt-6">
          <h3 className="font-display text-lg text-white mb-3">临界点 · IRR = 8% 安全边际</h3>
          <div className="overflow-x-auto rounded-xl border border-white/10">
            <table className="w-full text-sm font-mono">
              <thead className="bg-white/5 text-xs uppercase tracking-[0.15em] text-ink-300">
                <tr>
                  <th className="p-3 text-left">因素</th>
                  <th className="p-3 text-right">临界值</th>
                  <th className="p-3 text-right">安全边际</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {sensitivity.criticalPoints.map((c) => (
                  <tr key={c.factor}>
                    <td className="p-3 text-ink-100">{c.factor}</td>
                    <td className="p-3 text-right text-white">{c.threshold}</td>
                    <td className="p-3 text-right text-charge-green">{c.margin}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Section>

      <Section
        eyebrow="国际/国内对标"
        title="基准超越国际 · 极限挑战行业极限"
      >
        <div className="overflow-x-auto rounded-2xl border border-white/10">
          <table className="w-full text-sm font-mono">
            <thead className="bg-white/5 text-xs uppercase tracking-[0.15em] text-ink-300">
              <tr>
                <th className="p-3 text-left">指标</th>
                <th className="p-3 text-right">国际同类</th>
                <th className="p-3 text-right">国内同类</th>
                <th className="p-3 text-right text-wind-cyan">本项目基准</th>
                <th className="p-3 text-right text-charge-green">本项目极限</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {internationalBenchmark.map((b) => (
                <tr key={b.metric} className="hover:bg-white/[0.02]">
                  <td className="p-3 font-display text-white">{b.metric}</td>
                  <td className="p-3 text-right text-ink-300">{b.international}</td>
                  <td className="p-3 text-right text-ink-200">{b.china}</td>
                  <td className="p-3 text-right text-wind-cyan">{b.baseline}</td>
                  <td className="p-3 text-right text-charge-green">{b.extreme}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section
        id="payback-08y"
        eyebrow="0.8 年专章 · 内部决策清单"
        title="光伏单体 0.93 年回收 · 6 项前置条件"
        description="本节为业主内部决策清单，不构成对外承诺。基准情景下光伏单体回收期 3.20 年；当 6 项前置条件全部成立时，光伏单体动态回收期可压缩至 0.93 年。"
      >
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {payback08yPreconditions.map((p) => (
            <div key={p.id} className="surface flex flex-col gap-2 p-5">
              <div className="flex items-center justify-between">
                <Badge tone="gold">{p.id}</Badge>
                <Badge tone={p.controllability === '高' ? 'green' : p.controllability === '中' ? 'amber' : 'red'}>
                  可控性 {p.controllability}
                </Badge>
              </div>
              <p className="font-display text-base text-white">{p.condition}</p>
              <p className="text-xs leading-5 text-ink-200">实现路径：{p.path}</p>
              <p className="text-[11px] text-ink-300">主要风险：{p.risk}</p>
            </div>
          ))}
        </div>

        <h3 className="mt-10 font-display text-xl text-white">三档单体光伏对比</h3>
        <div className="mt-3 overflow-x-auto rounded-2xl border border-white/10">
          <table className="w-full text-xs font-mono">
            <thead className="bg-white/5 uppercase tracking-[0.15em] text-ink-300">
              <tr>
                <th className="p-3 text-left">情景</th>
                <th className="p-3 text-right">EPC 元/瓦</th>
                <th className="p-3 text-right">投资 万元</th>
                <th className="p-3 text-right">小时</th>
                <th className="p-3 text-right">自用比</th>
                <th className="p-3 text-right">均价</th>
                <th className="p-3 text-right">收入</th>
                <th className="p-3 text-right">净 CF</th>
                <th className="p-3 text-right">静态回收</th>
                <th className="p-3 text-right">动态 @8%</th>
                <th className="p-3 text-right">IRR</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {payback08ySolarUnit.map((u, i) => (
                <tr key={u.label} className={i === 2 ? 'bg-charge-green/5' : ''}>
                  <td className="p-3 font-display text-white">{u.label}</td>
                  <td className="p-3 text-right">{u.epcYuanPerW}</td>
                  <td className="p-3 text-right">{u.totalInvestmentWan.toLocaleString()}</td>
                  <td className="p-3 text-right">{u.annualHours.toLocaleString()}</td>
                  <td className="p-3 text-right">{u.selfUseShare}</td>
                  <td className="p-3 text-right">{u.avgPriceYuanPerKwh}</td>
                  <td className="p-3 text-right">{u.annualRevenueWan.toLocaleString()}</td>
                  <td className="p-3 text-right text-charge-green">{u.netCFWan.toLocaleString()}</td>
                  <td className="p-3 text-right">{u.staticPayback}</td>
                  <td className="p-3 text-right text-wind-cyan">{u.dynamicPayback8pct}</td>
                  <td className="p-3 text-right text-solar-gold">{u.irr}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="data-source mt-4">
          资料来源：可研 §9.5.3 / §9.5.4 · 0.8 年回收专章
        </p>
      </Section>

      <Section
        eyebrow="情景披露策略"
        title="对外只承诺基准 · 内部追求激进 · 决策评估极限"
      >
        <div className="grid gap-4 lg:grid-cols-3">
          {scenarios.map((s) => (
            <div key={s.id} className="surface-raised flex flex-col gap-3 p-5">
              <h3 className="font-display text-xl text-white">{s.label}</h3>
              <p className="text-xs text-ink-300">{s.tagline}</p>
              <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                <span className="text-ink-300">项目 IRR</span><span className="text-white">{s.projectIRR}%</span>
                <span className="text-ink-300">资本金 IRR</span><span className="text-white">{s.equityIRR}%</span>
                <span className="text-ink-300">动态回收</span><span className="text-white">{s.paybackYears} 年</span>
                <span className="text-ink-300">综合 LCOE</span><span className="text-white">{s.lcoe} 元/kWh</span>
                <span className="text-ink-300">25 年 NPV</span><span className="text-white">{(s.npv25y8pct / 10_000).toFixed(2)} 亿元</span>
                <span className="text-ink-300">最低 DSCR</span><span className="text-white">{s.minDSCR}</span>
              </div>
              <p className="mt-2 border-t border-white/10 pt-3 text-[11px] text-ink-200">
                披露策略：{s.disclosurePolicy}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-8">
          <Button asChild variant="primary" size="md">
            <Link href="/investors/#downloads">
              <Download className="size-4" />
              下载基准情景执行摘要 PDF
            </Link>
          </Button>
        </div>
      </Section>
    </>
  );
}
