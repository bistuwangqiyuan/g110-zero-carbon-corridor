import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Download, Mail, Phone } from 'lucide-react';
import { Section } from '@/components/common/section';
import { Stat } from '@/components/common/stat';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { scenarios, financing, equityComposition } from '@/lib/data/financials';
import { project } from '@/lib/data/project';

export const metadata: Metadata = {
  title: '投资者关系 · IR · 下载中心',
  description:
    '投资者关系：基准情景 IRR 9.8%、资本金 IRR 15.2%、动态回收 6.1 年、最低 DSCR 1.42；银行、产业资本、地方引导基金接洽通道。',
};

const baseline = scenarios[0]!;
const aggressive = scenarios[1]!;
const extreme = scenarios[2]!;

const downloads = [
  { id: 'D1', name: '基准情景执行摘要', size: '2.4 MB', format: 'PDF', updated: '2026-04-18', tone: 'gold' as const },
  { id: 'D2', name: '完整可行性研究报告 V2.0', size: '18.6 MB', format: 'PDF', updated: '2026-04-18', tone: 'cyan' as const },
  { id: 'D3', name: '财务模型 25 年现金流', size: '780 KB', format: 'XLSX', updated: '2026-04-18', tone: 'gold' as const },
  { id: 'D4', name: '工程方案技术规格书', size: '5.8 MB', format: 'PDF', updated: '2026-04-18', tone: 'cyan' as const },
  { id: 'D5', name: 'ESG 报告（含 IFC / GRI 对标）', size: '3.2 MB', format: 'PDF', updated: '2026-04-18', tone: 'green' as const },
  { id: 'D6', name: '13 项协议清单（脱敏版）', size: '1.5 MB', format: 'PDF', updated: '2026-04-18', tone: 'silver' as const },
  { id: 'D7', name: '24 项风险矩阵 + 应急预案目录', size: '1.1 MB', format: 'PDF', updated: '2026-04-18', tone: 'violet' as const },
  { id: 'D8', name: '数字孪生平台白皮书', size: '4.0 MB', format: 'PDF', updated: '2026-04-18', tone: 'cyan' as const },
];

export default function InvestorsPage() {
  return (
    <>
      <Section
        eyebrow="投资者关系 · Investor Relations"
        title="银行 · 产业资本 · 地方引导基金 · 欢迎接洽"
        description={`总投资 ${(baseline.investment / 10_000).toFixed(2)} 亿元，资本金 1.78 亿元，债务 4.27 亿元（国开行 / 农发行 / 兴业绿色信贷 / 绿色债券一期）。基准情景项目 IRR ${baseline.projectIRR}%、资本金 IRR ${baseline.equityIRR}%、动态回收 ${baseline.paybackYears} 年、最低偿债备付率 ${baseline.minDSCR}。`}
        paddingY="tight"
      >
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <Stat label="项目 IRR" value={baseline.projectIRR} unit="%" accent="green" detail="基准情景" />
          <Stat label="资本金 IRR" value={baseline.equityIRR} unit="%" accent="green" detail="资本金 25%" />
          <Stat label="动态回收期" value={baseline.paybackYears} unit="年" accent="violet" detail="基准 / 资本金 4.7 年" />
          <Stat label="最低 DSCR" value={baseline.minDSCR} accent="silver" detail="行业 1.30 准入" />
          <Stat label="25 年累计 NPV" value={(baseline.npv25y8pct / 10_000).toFixed(2)} unit="亿元 @8%" accent="gold" />
          <Stat label="25 年累计净利" value={(baseline.cumulativeProfit25y / 10_000).toFixed(1)} unit="亿元" accent="gold" />
          <Stat label="综合 LCOE" value={baseline.lcoe} unit="元/kWh" accent="cyan" detail="国际 0.31 / 国内 0.27" />
          <Stat label="ESG 评级" value="AA" accent="green" detail="IFC / UN PRI / GRI G4" />
        </div>
      </Section>

      <Section
        eyebrow="三档情景 · 一目了然"
        title="对外披露 · 内部努力 · 决策清单"
      >
        <div className="grid gap-4 lg:grid-cols-3">
          {[baseline, aggressive, extreme].map((s, i) => (
            <div
              key={s.id}
              className="surface-raised flex flex-col gap-3 p-6"
              style={{ borderColor: i === 0 ? 'rgba(79,179,204,0.4)' : undefined }}
            >
              <div className="flex items-baseline justify-between">
                <h3 className="font-display text-xl text-white">{s.label}</h3>
                {i === 0 ? <Badge tone="cyan">对外口径</Badge> : i === 1 ? <Badge tone="gold">内部</Badge> : <Badge tone="green">决策</Badge>}
              </div>
              <p className="text-xs text-ink-300">{s.tagline}</p>
              <div className="grid grid-cols-2 gap-y-1 text-xs font-mono">
                <span className="text-ink-300">IRR</span>
                <span className="text-white text-right">{s.projectIRR}%</span>
                <span className="text-ink-300">资本金 IRR</span>
                <span className="text-white text-right">{s.equityIRR}%</span>
                <span className="text-ink-300">回收期</span>
                <span className="text-white text-right">{s.paybackYears} 年</span>
                <span className="text-ink-300">LCOE</span>
                <span className="text-white text-right">{s.lcoe} 元/kWh</span>
                <span className="text-ink-300">25 年 NPV</span>
                <span className="text-white text-right">{(s.npv25y8pct / 10_000).toFixed(1)} 亿</span>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-6">
          <Button asChild variant="primary" size="md">
            <Link href="/economics/">
              完整三档情景 + 0.8 年专章
              <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>
      </Section>

      <Section
        eyebrow="资金筹措结构"
        title={`资本金 ${equityComposition.length} 方持股 + ${financing.length} 类融资工具`}
      >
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
      </Section>

      <Section
        id="downloads"
        eyebrow="下载中心 · Investor Materials"
        title="8 份核心材料 · 持续更新"
        description="材料以 V2.0 / 2026-04-18 为基线版本；签订保密协议后可获取详细财务模型与协议正本。"
      >
        <div className="grid gap-3 sm:grid-cols-2">
          {downloads.map((d) => (
            <div key={d.id} className="surface group flex items-center justify-between gap-4 p-5 transition-colors hover:border-solar-gold/40">
              <div className="flex items-center gap-4">
                <Download className="size-5 text-solar-gold" />
                <div>
                  <p className="font-display text-sm text-white">{d.name}</p>
                  <p className="mt-0.5 font-mono text-[11px] text-ink-300">
                    {d.format} · {d.size} · 更新 {d.updated}
                  </p>
                </div>
              </div>
              <Badge tone={d.tone}>{d.format}</Badge>
            </div>
          ))}
        </div>
        <p className="data-source mt-4">说明：下载链接将在 NDA 签订后向 IR 邮箱发送。当前为材料目录预览。</p>
      </Section>

      <Section paddingY="tight">
        <div className="surface-raised relative overflow-hidden p-8 sm:p-12">
          <div className="absolute inset-0 bg-corridor-hero opacity-40" aria-hidden />
          <div className="relative grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-center">
            <div>
              <p className="eyebrow">投资者关系联络</p>
              <h2 className="mt-3 font-display text-display-md font-medium text-white">
                与项目部 IR 团队 1 个工作日内回复
              </h2>
              <p className="mt-3 max-w-2xl text-ink-200">
                我们承诺在 1 个工作日内回复 IR 邮箱来件，3 个工作日内组织线上路演，5 个工作日内安排现场（怀来 / 张家口 / 北京）会面。
              </p>
              <div className="mt-5 flex flex-wrap gap-4 text-sm text-ink-100">
                <span className="inline-flex items-center gap-2"><Mail className="size-4 text-solar-gold" /> investor@g110-corridor.cn</span>
                <span className="inline-flex items-center gap-2"><Phone className="size-4 text-solar-gold" /> +86 0313 6655 8000</span>
              </div>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <Button asChild variant="primary" size="lg">
                <Link href="/contact/">联系项目部</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/economics/">完整财务方案</Link>
              </Button>
            </div>
          </div>
        </div>
        <p className="data-source mt-4">特许经营期：{project.schedule.commercialOperation} → {project.schedule.concessionEnd}</p>
      </Section>
    </>
  );
}
