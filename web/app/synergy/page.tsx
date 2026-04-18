import type { Metadata } from 'next';
import { Section } from '@/components/common/section';
import { Stat } from '@/components/common/stat';
import { Badge } from '@/components/ui/badge';
import { CheckCircle2 } from 'lucide-react';
import {
  g110Project,
  cooperationAgreements,
  synergyValue,
  synergyTotal,
  agreementList,
  boundaryPrinciples,
} from '@/lib/data/synergy';

export const metadata: Metadata = {
  title: 'G110 协同 · 13 项协议 · 3.4-5.0 亿协同价值',
  description:
    '与 G110 主体工程 25 年协同：6 大共建协议、13 项合同清单、7 大边界划分原则，量化协同价值 3.4-5.0 亿元。',
};

export default function SynergyPage() {
  return (
    <>
      <Section
        eyebrow="G110 主体工程"
        title={g110Project.fullName}
        description={`${g110Project.totalKm} km · ${g110Project.lanes} · 设计时速 ${g110Project.speed} km/h · 总投资 ${g110Project.totalInvestmentBillion} 亿元 · 25 年特许期 ${g110Project.startDate}—${g110Project.endDate}（${g110Project.feasibilityVersion}）`}
        paddingY="tight"
      >
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <Stat label="走廊长度" value={g110Project.totalKm} unit="km" accent="silver" />
          <Stat label="总投资" value={g110Project.totalInvestmentBillion} unit="亿元" accent="silver" detail="G110 主体" />
          <Stat label="电站特许期" value={g110Project.concessionYears} unit="年" accent="violet" detail="与 G110 同步" />
          <Stat
            label="25 年协同价值"
            value={`${synergyTotal.rangeLow}-${synergyTotal.rangeHigh}`}
            unit="亿元"
            accent="gold"
            detail={`基准点 ${synergyTotal.baselinePoint} 亿元`}
          />
        </div>
      </Section>

      <Section
        eyebrow="6 大共建协议"
        title="与 G110 项目公司 + 地方政府 6 大核心合作"
        description="协议明确双方权责、付款方式、收益分配，是项目融资关闭与监管批复的前置条件。"
      >
        <div className="grid gap-3 lg:grid-cols-2">
          {cooperationAgreements.map((a) => (
            <div key={a.title} className="surface flex flex-col gap-3 p-5">
              <div className="flex items-baseline justify-between">
                <h3 className="font-display text-base text-white">{a.title}</h3>
                <Badge tone="cyan">{a.term}</Badge>
              </div>
              <p className="text-xs text-ink-300">协议方：{a.party}</p>
              <div className="flex flex-col gap-1 border-t border-white/5 pt-3 text-sm">
                <p className="text-ink-100"><span className="text-ink-300">付款：</span>{a.payment}</p>
                <p className="text-charge-green"><span className="text-ink-300">G110 收益：</span>{a.benefit}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="协同价值 · 25 年累计"
        title={`${synergyTotal.rangeLow}-${synergyTotal.rangeHigh} 亿元 · 7 项可量化路径`}
        description="协同价值通过 7 项可量化路径 25 年累计实现，包含直接电费节约、租金、5G/广告、品牌价值、碳资产共享等。"
      >
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {synergyValue.map((v) => (
            <div key={v.item} className="surface-raised flex flex-col gap-3 p-5">
              <div className="flex items-baseline justify-between">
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
      </Section>

      <Section
        eyebrow="13 项协议清单"
        title="边界 SOR-1 → SOR-13"
        description="所有协议以「边界 SOR-编号」标识，便于法律审查、变更跟踪与审计；其中 SOR-1—SOR-7 为强制性，SOR-8—SOR-13 为协同性。"
      >
        <div className="grid gap-2 sm:grid-cols-2">
          {agreementList.map((a, i) => (
            <div key={a} className="surface flex items-center gap-3 p-4">
              <span className="font-mono text-xs text-solar-gold">SOR-{i + 1}</span>
              <p className="text-sm text-ink-100">{a}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="边界划分 · 7 大原则"
        title="财务独立 · 物理共用 · 风险隔离 · 收益分摊"
        description="电站不是 G110 的'附庸'，而是与 G110 共同打造'零碳走廊'国家级品牌的双主体共建项目。"
      >
        <div className="grid gap-3 lg:grid-cols-2">
          {boundaryPrinciples.map((p) => (
            <div key={p.principle} className="surface flex items-start gap-3 p-5">
              <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-charge-green" />
              <div>
                <p className="font-display text-base text-white">{p.principle}</p>
                <p className="mt-1 text-sm text-ink-200">{p.detail}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="data-source mt-4">资料来源：可研 §6.3 / §6.4</p>
      </Section>
    </>
  );
}
