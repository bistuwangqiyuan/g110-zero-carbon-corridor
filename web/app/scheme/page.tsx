import type { Metadata } from 'next';
import { Section } from '@/components/common/section';
import { Stat } from '@/components/common/stat';
import { Badge } from '@/components/ui/badge';
import { SubsystemGrid } from '@/components/sections/subsystem-grid';
import { InvestmentDonut } from '@/components/visuals/investment-donut';
import { workgroups, localizationRates } from '@/lib/data/subsystems';
import { subsystemHeroPhoto } from '@/lib/data/site-media';
import { StockPhotoBanner } from '@/components/common/stock-photo-banner';

export const metadata: Metadata = {
  title: '工程方案 · 6 大子系统 · 12 子工程',
  description:
    '路 · 光 · 风 · 储 · 充 · 网 · 算：依附 G110 公路本体的"路衍式"系统，6 大子系统、12 子工程编号 WGS-01 至 WGS-12。',
};

export default function SchemePage() {
  return (
    <>
      <Section
        eyebrow="工程方案 · 总览"
        title="6 大子系统 · 12 子工程 · 路衍式系统"
        description="整个电站不是 6 个独立项目的拼装，而是依附 G110 公路本体、依附路衍设施屋顶、依附飞地小型场地的'路衍式系统'。每一个子系统都和 G110 主体工程发生物理或运营协同。"
        paddingY="tight"
      >
        <StockPhotoBanner
          photo={subsystemHeroPhoto['grid-tie']}
          className="mb-8"
          aspectClassName="aspect-[16/9]"
        />
        <SubsystemGrid />
      </Section>

      <Section
        eyebrow="投资构成 · 7.11 亿元"
        title="按子系统投资分布"
        description="动态总投资 7.11 亿元，含静态 6.77 亿、基本预备费 5%、建设期利息 0.25 亿元；其他费用涵盖管理、监理、设计、法律、用地、造林、培训。"
      >
        <div className="surface-raised p-5 sm:p-7">
          <InvestmentDonut height={360} />
        </div>
      </Section>

      <Section
        eyebrow="12 子工程 · WGS-01 → WGS-12"
        title="工程编号体系"
        description="每个子工程对应独立的设计、采购、施工与验收单元；工期与 G110 主体工程严格对接。"
      >
        <div className="overflow-x-auto rounded-2xl border border-white/10">
          <table className="min-w-[820px] w-full text-sm">
            <thead className="bg-white/5 text-xs uppercase tracking-[0.15em] text-ink-300">
              <tr>
                <th className="p-3 text-left">编号</th>
                <th className="p-3 text-left">子工程</th>
                <th className="p-3 text-right">规模</th>
                <th className="p-3 text-left">布置位置</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {workgroups.map((w) => (
                <tr key={w.id} className="hover:bg-white/[0.02]">
                  <td className="p-3 font-mono text-solar-gold">{w.id}</td>
                  <td className="p-3 font-display text-white">{w.name}</td>
                  <td className="p-3 text-right font-mono text-wind-cyan">{w.capacity}</td>
                  <td className="p-3 text-ink-200">{w.placement}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section
        eyebrow="国产化率 · ≥ 95%"
        title="供应链 100% 国产 + 部分自产"
        description="核心设备国产化率 ≥ 95%，业主关联方供应光伏组件、复合垂直轴风机；外采主流国产供应商。"
      >
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {localizationRates.map((l) => (
            <div key={l.component} className="surface flex flex-col gap-2 p-4">
              <div className="flex items-baseline justify-between">
                <span className="font-display text-base text-white">{l.component}</span>
                <span className="font-mono text-xl text-charge-green">{l.rate}%</span>
              </div>
              <p className="text-xs text-ink-300">{l.note}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="关键指标"
        title="工程方案五大约束"
      >
        <div className="grid gap-3 lg:grid-cols-5 sm:grid-cols-2">
          <Stat label="总并网装机" value="198" unit="MW" accent="cyan" />
          <Stat label="动态总投资" value="7.11" unit="亿元" accent="gold" detail="3.59 元/瓦" />
          <Stat label="工程总数" value="12" unit="子工程" accent="silver" />
          <Stat label="国产化率" value="≥ 95" unit="%" accent="green" />
          <Stat label="工期" value="36" unit="月" accent="violet" detail="2026 Q3 → 2028-09" />
        </div>
        <div className="mt-6 flex flex-wrap gap-2">
          <Badge tone="gold">业主自产光伏</Badge>
          <Badge tone="gold">业主自产复合垂直轴风机</Badge>
          <Badge tone="cyan">外采水平轴风机：金风/远景/明阳</Badge>
          <Badge tone="violet">储能 LFP 314 Ah · 1500 V</Badge>
          <Badge tone="silver">110 kV 主变：许继/平高/西电</Badge>
        </div>
      </Section>
    </>
  );
}
