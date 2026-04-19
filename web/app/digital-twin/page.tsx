import type { Metadata } from 'next';
import { Section } from '@/components/common/section';
import { Stat } from '@/components/common/stat';
import { Badge } from '@/components/ui/badge';
import { RevenueStack } from '@/components/visuals/revenue-stack';
import { architecture, modules, revenueLayers, dashboardKPIs } from '@/lib/data/digital-twin';

export const metadata: Metadata = {
  title: '数字孪生 · 4 层架构 · 5 层收益 · 7 大业务模块',
  description:
    '基于华为/阿里云 IoT 的数字孪生平台：4 层架构（感知/连接/平台/应用）+ 7 大业务模块 + 5 层收益结构（电力/充电/碳资产/辅助服务/增值）。',
};

export default function DigitalTwinPage() {
  return (
    <>
      <Section
        eyebrow="数字孪生 · Digital Twin"
        title="4 层架构 · 7 大业务模块 · 5 层收益"
        description="数字孪生不是一个独立的'大屏'项目，而是贯穿规划、设计、建设、运营、退役全生命周期的智能中枢，是 5 层收益结构的技术底座。"
        paddingY="tight"
      >
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <Stat label="测点数" value="10,000+" accent="cyan" detail="组件级 IV / 风机 SCADA / BMS / EMS" />
          <Stat label="边缘节点" value={2} unit="个" accent="silver" detail="K3 + K48 升压站合建" />
          <Stat label="平台投资" value="0.45" unit="亿元" accent="gold" detail="占总投资 6.5%" />
          <Stat label="国产化率" value={95} unit="%" accent="green" detail="华为 / 阿里 + 自研" />
        </div>
      </Section>

      <Section
        eyebrow="4 层架构 · L1 → L4"
        title="感知 · 连接 · 平台 · 应用"
        description="参照 IIoT 4 层参考架构（IEC 61850 + IEC 62443），全栈基于国产云与开源中间件构建。"
      >
        <div className="grid gap-3 lg:grid-cols-2">
          {architecture.map((a) => (
            <div key={a.id} className="surface-raised flex flex-col gap-3 p-5">
              <div className="flex items-baseline justify-between">
                <h3 className="font-display text-xl text-white">{a.id} · {a.name}</h3>
                <Badge tone="cyan">Layer</Badge>
              </div>
              <p className="text-sm leading-6 text-ink-200">{a.description}</p>
              <div className="flex flex-wrap gap-2 border-t border-white/5 pt-3">
                {a.elements.map((e) => (
                  <Badge key={e} tone="muted">{e}</Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="7 大业务模块"
        title="智能运维 · 功率预测 · 消纳优化 · 储能调度 · 碳资产 · 现货+辅助 · 联合品牌"
      >
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {modules.map((m) => (
            <div key={m.id} className="surface flex flex-col gap-3 p-5">
              <div className="flex items-baseline justify-between">
                <span className="font-mono text-xs text-solar-gold">{m.id}</span>
                <Badge tone="violet">{m.name}</Badge>
              </div>
              <p className="text-sm leading-6 text-ink-200">{m.capability}</p>
              <p className="text-xs leading-5 text-charge-green border-t border-white/5 pt-3">
                收益：{m.revenue}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="5 层收益结构"
        title="基础盘 + 抗政策 + 抗市场波动"
        description="第 1 层电力售电是基础盘，第 2-5 层为复合收益基座，构筑 25 年穿越商业周期的多元收入体系。"
      >
        <div className="surface-raised p-5 sm:p-7">
          <RevenueStack height={320} />
        </div>
        <div className="mt-6 overflow-x-auto rounded-2xl border border-white/10">
          <table className="w-full text-sm">
            <thead className="bg-white/5 text-xs uppercase tracking-[0.15em] text-ink-300">
              <tr>
                <th className="p-3 text-left">层</th>
                <th className="p-3 text-left">收益项</th>
                <th className="p-3 text-right">年金额（万元）</th>
                <th className="p-3 text-right">占比</th>
                <th className="p-3 text-left">来源</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 font-mono text-xs">
              {revenueLayers.map((l) => (
                <tr key={l.layer}>
                  <td className="p-3" style={{ color: l.color }}>L{l.layer}</td>
                  <td className="p-3 font-display text-white">{l.name}</td>
                  <td className="p-3 text-right text-white">{l.amountWan.toLocaleString()}</td>
                  <td className="p-3 text-right text-ink-200">{l.share}%</td>
                  <td className="p-3 text-ink-300">{l.source}</td>
                </tr>
              ))}
            </tbody>
            <tfoot className="bg-white/[0.03] font-mono text-xs">
              <tr>
                <td className="p-3 text-solar-gold" colSpan={2}>基准合计 · 不含 CCER</td>
                <td className="p-3 text-right text-solar-gold">17,678</td>
                <td className="p-3 text-right text-solar-gold">100%</td>
                <td className="p-3 text-ink-300">可研 §7.3.1 / §9.4.2</td>
              </tr>
              <tr>
                <td className="p-3 text-charge-green" colSpan={2}>极限合计 · 含 CCER 852 万</td>
                <td className="p-3 text-right text-charge-green">18,530</td>
                <td className="p-3 text-right text-charge-green">+4.8%</td>
                <td className="p-3 text-ink-300">28.4 万吨 × 30 元/吨</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </Section>

      <Section
        eyebrow="数字孪生大屏 · Real-time KPIs"
        title="8 项典型实时指标"
        description="数字孪生大屏面向调度中心、政府监管与公众参观开放（公众侧采用脱敏与限流），是品牌运营的核心载体。"
      >
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {dashboardKPIs.map((k) => (
            <div key={k.kpi} className="surface flex flex-col gap-1 p-4">
              <p className="text-xs text-ink-300">{k.kpi}</p>
              <div className="flex items-baseline gap-2">
                <span className="font-display text-2xl text-wind-cyan">{k.baseline}</span>
                <span className="text-xs text-ink-300">{k.unit}</span>
              </div>
            </div>
          ))}
        </div>
        <p className="data-source mt-4">资料来源：可研 §7.4 · 数字孪生大屏 KPI</p>
      </Section>
    </>
  );
}
