import type { Metadata } from 'next';
import { Section } from '@/components/common/section';
import { Stat } from '@/components/common/stat';
import { Badge } from '@/components/ui/badge';
import { CheckCircle2 } from 'lucide-react';
import { ESGRadar } from '@/components/visuals/esg-radar';
import { CountUp } from '@/components/common/count-up';
import {
  emissionReduction,
  esgScores,
  unSdgs,
  socialBenefits,
  ecoCompliance,
  biodiversity,
} from '@/lib/data/esg';
import { esgBanner } from '@/lib/data/site-media';
import { StockPhotoBanner } from '@/components/common/stock-photo-banner';

export const metadata: Metadata = {
  title: '环境与社会 · ESG AA · 25 年减排 710 万吨',
  description:
    '环境效益：年减排 CO₂ 28.4 万吨、25 年累计 710 万吨；ESG 评级 AA（E92/S88/G90）；对接 7 项 UN SDG；14 项社会效益；11 项生态合规。',
};

export default function EsgPage() {
  return (
    <>
      <Section
        eyebrow="环境与社会 · ESG"
        title={`ESG 评级 ${esgScores.rating} · 对标 IFC / UN PRI / GRI G4`}
        description="对标国际权威 ESG 框架，全面披露环境、社会、治理三维度成效。"
        paddingY="tight"
      >
        <StockPhotoBanner photo={esgBanner} className="mb-8" aspectClassName="aspect-[16/9]" />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <Stat
            label="年减排 CO₂"
            value={<CountUp end={emissionReduction.annual.co2 / 10_000} decimals={1} />}
            unit="万吨"
            accent="green"
            source="可研 §10.5"
          />
          <Stat
            label="25 年累计"
            value={<CountUp end={emissionReduction.lifecycle25y.co2 / 10_000} decimals={0} />}
            unit="万吨"
            accent="green"
            detail="基准情景"
          />
          <Stat
            label="年节约标煤"
            value={<CountUp end={emissionReduction.annual.coal / 10_000} decimals={1} />}
            unit="万吨"
            accent="cyan"
          />
          <Stat
            label="等效造林"
            value={<CountUp end={emissionReduction.lifecycle25y.forestEquivalent} />}
            unit="公顷"
            accent="green"
            detail="25 年累计"
          />
        </div>
      </Section>

      <Section
        eyebrow="ESG 三维评分 · AA 评级"
        title="E92 · S88 · G90"
        description="评分采用业主/银行/三方评级机构对标方法，与 MSCI、Sustainalytics、CSI 框架接轨。"
      >
        <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr]">
          <div className="surface-raised p-5">
            <ESGRadar />
          </div>
          <div className="grid gap-3">
            {esgScores.sub.map((s) => (
              <div key={s.dimension} className="surface flex flex-col gap-2 p-5">
                <div className="flex items-baseline justify-between">
                  <h3 className="font-display text-lg text-white">{s.dimension}</h3>
                  <span className="font-display text-3xl text-charge-green">{s.score}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {s.key.map((k) => (
                    <Badge key={k} tone="muted">{k}</Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section
        eyebrow="减排详细数据 · Annual / Lifecycle"
        title="6 项主要污染物 · 25 年累计减排表"
      >
        <div className="overflow-x-auto rounded-2xl border border-white/10">
          <table className="w-full text-sm">
            <thead className="bg-white/5 text-xs uppercase tracking-[0.15em] text-ink-300">
              <tr>
                <th className="p-3 text-left">污染物</th>
                <th className="p-3 text-right">年减排</th>
                <th className="p-3 text-right">25 年累计</th>
                <th className="p-3 text-left">单位</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 font-mono text-xs">
              <Row label="CO₂" annual={emissionReduction.annual.co2} life={emissionReduction.lifecycle25y.co2} unit="吨" />
              <Row label="SO₂" annual={emissionReduction.annual.so2} life={emissionReduction.lifecycle25y.so2} unit="吨" />
              <Row label="NOx" annual={emissionReduction.annual.nox} life={emissionReduction.lifecycle25y.nox} unit="吨" />
              <Row label="标煤" annual={emissionReduction.annual.coal} life={emissionReduction.lifecycle25y.coal} unit="吨" />
              <Row label="水" annual={emissionReduction.annual.water} life={emissionReduction.lifecycle25y.water} unit="吨" />
              <Row label="烟尘" annual={emissionReduction.annual.smoke} life={emissionReduction.annual.smoke * 25} unit="吨" />
            </tbody>
          </table>
        </div>
        <p className="data-source mt-3">{emissionReduction.source}</p>
      </Section>

      <Section
        eyebrow="UN SDG · 7 项对应"
        title="对接联合国可持续发展目标"
      >
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {unSdgs.map((s) => (
            <div key={s.id} className="surface flex items-start gap-3 p-5">
              <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-md bg-charge-green/15 font-display text-base text-charge-green">
                {s.id}
              </span>
              <div>
                <p className="font-display text-base text-white">SDG {s.id} · {s.name}</p>
                <p className="mt-1 text-xs text-ink-300">{s.tag}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="社会效益 · 14 项"
        title="就业 · 税收 · 产业 · 公共服务"
      >
        <div className="grid gap-2 sm:grid-cols-2">
          {socialBenefits.map((b, i) => (
            <div key={b} className="surface flex items-center gap-3 p-4">
              <span className="font-mono text-xs text-charge-green">#{(i + 1).toString().padStart(2, '0')}</span>
              <p className="text-sm text-ink-100">{b}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="生态合规 · 11 项"
        title="0 占用基本农田 / 自然保护区 / 永久基本草原"
        description="所有指标均严于国家强制标准；项目获得河北省生态环境厅原则性认可。"
      >
        <div className="overflow-x-auto rounded-2xl border border-white/10">
          <table className="w-full text-sm">
            <thead className="bg-white/5 text-xs uppercase tracking-[0.15em] text-ink-300">
              <tr>
                <th className="p-3 text-left">指标</th>
                <th className="p-3 text-left">限值</th>
                <th className="p-3 text-left">本项目实测</th>
                <th className="p-3 text-center">合规</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {ecoCompliance.map((e) => (
                <tr key={e.item} className="hover:bg-white/[0.02]">
                  <td className="p-3 font-display text-sm text-white">{e.item}</td>
                  <td className="p-3 font-mono text-xs text-ink-200">{e.limit}</td>
                  <td className="p-3 font-mono text-xs text-charge-green">{e.actual}</td>
                  <td className="p-3 text-center">
                    {e.pass ? <CheckCircle2 className="inline size-4 text-charge-green" /> : '—'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section
        eyebrow="生物多样性"
        title="迁徙鸟类保护 · 6 项措施"
        description={biodiversity.migrationRoute}
      >
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {biodiversity.measures.map((m, i) => (
            <div key={m} className="surface flex items-start gap-3 p-4">
              <span className="font-mono text-xs text-charge-green">M{(i + 1).toString().padStart(2, '0')}</span>
              <p className="text-sm text-ink-100">{m}</p>
            </div>
          ))}
        </div>
        <div className="mt-6">
          <Stat
            label="预期鸟撞率"
            value={biodiversity.expectedBirdStrike}
            accent="green"
            detail="行业平均 1.5 只/MW·年"
            source="鸟类保护方案"
          />
        </div>
      </Section>
    </>
  );
}

function Row({
  label,
  annual,
  life,
  unit,
}: {
  label: string;
  annual: number;
  life: number;
  unit: string;
}) {
  return (
    <tr className="hover:bg-white/[0.02]">
      <td className="p-3 font-display text-base text-white">{label}</td>
      <td className="p-3 text-right text-charge-green">{annual.toLocaleString()}</td>
      <td className="p-3 text-right text-charge-green">{life.toLocaleString()}</td>
      <td className="p-3 text-ink-300">{unit}</td>
    </tr>
  );
}
