import type { Metadata } from 'next';
import { Section } from '@/components/common/section';
import { Stat } from '@/components/common/stat';
import { Badge } from '@/components/ui/badge';
import { CheckCircle2 } from 'lucide-react';
import {
  regionalSubstations,
  gridConnectionCapacity,
  consumptionPaths,
  consumptionTotals,
  dcCustomers,
  highwaySelfUse,
  stabilityChecks,
  harmonics,
} from '@/lib/data/grid';
import { gridBanner } from '@/lib/data/site-media';
import { StockPhotoBanner } from '@/components/common/stock-photo-banner';

export const metadata: Metadata = {
  title: '接入与消纳 · 110 kV × 2 + 5 层消纳路径',
  description:
    '电网接入：1# K3 + 2# K48 双 110 kV 双回方案；消纳：5 层路径（公路自用 / 现货 / 长协 / 充电 / 上网）合计 388,608 MWh，加权电价 0.388 元/kWh。',
};

export default function GridPage() {
  return (
    <>
      <Section
        eyebrow="电网接入 · 110 kV 双站双回"
        title="1# K3 + 2# K48 · 6+8 km 出线"
        description="采用 110 kV 双站双回方案，沙城变与桑园变互为备用，N-1 工况下系统稳定，暂态电压 800 ms 恢复。"
        paddingY="tight"
      >
        <StockPhotoBanner photo={gridBanner} className="mb-8" />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <Stat label="升压站" value={2} unit="座" accent="violet" detail="1# K3 + 2# K48" />
          <Stat label="单站容量" value="100" unit="MVA" accent="silver" detail="110 kV / 35 kV" />
          <Stat label="35 kV 集电" value={65} unit="km" accent="silver" detail="与 G110 综合管廊共建" />
          <Stat label="无功补偿" value="60" unit="Mvar" accent="cyan" detail="SVG 30 Mvar × 2" />
        </div>
      </Section>

      <Section
        eyebrow="区域电网现状"
        title="5 座变电站 · 2 主接入 + 3 备用 / 远期"
      >
        <div className="overflow-x-auto rounded-2xl border border-white/10">
          <table className="min-w-[860px] w-full text-sm">
            <thead className="bg-white/5 text-xs uppercase tracking-[0.15em] text-ink-300">
              <tr>
                <th className="p-3 text-left">变电站</th>
                <th className="p-3 text-left">电压</th>
                <th className="p-3 text-left">容量</th>
                <th className="p-3 text-left">距离</th>
                <th className="p-3 text-left">现负载率</th>
                <th className="p-3 text-left">本项目可用</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {regionalSubstations.map((s) => (
                <tr key={s.name} className="hover:bg-white/[0.02]">
                  <td className="p-3 font-display text-white">{s.name}</td>
                  <td className="p-3 font-mono text-xs text-ink-200">{s.voltage}</td>
                  <td className="p-3 font-mono text-xs text-ink-200">{s.capacity}</td>
                  <td className="p-3 text-ink-200">{s.distance}</td>
                  <td className="p-3 text-ink-300">{s.loading}</td>
                  <td className="p-3 text-ink-100">{s.available}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section
        eyebrow="接入容量分配"
        title="对称分配 · 单站 99 MW · 总 198 MW"
      >
        <div className="grid gap-4 lg:grid-cols-2">
          {gridConnectionCapacity.map((g) => (
            <div key={g.station} className="surface-raised flex flex-col gap-3 p-5">
              <div className="flex items-baseline justify-between">
                <h3 className="font-display text-xl text-white">{g.station} 升压站</h3>
                <span className="font-mono text-2xl text-solar-gold">{g.total} MW</span>
              </div>
              <div className="grid grid-cols-3 gap-3 text-sm">
                <div>
                  <p className="text-xs text-ink-300">光伏</p>
                  <p className="font-mono text-base text-white">{g.solar} MW</p>
                </div>
                <div>
                  <p className="text-xs text-ink-300">风电</p>
                  <p className="font-mono text-base text-white">{g.wind} MW</p>
                </div>
                <div>
                  <p className="text-xs text-ink-300">储能</p>
                  <p className="font-mono text-base text-white">{g.storage}</p>
                </div>
              </div>
              <p className="text-xs text-ink-300">主变：{g.transformer}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="5 层消纳路径"
        title={`年总电量 ${consumptionTotals.totalMWh.toLocaleString()} MWh · 加权电价 ${consumptionTotals.weightedPrice} 元/kWh`}
        description="多元消纳：公路自用替代锁定高价、绿电长协对冲风险、现货市场+辅助服务保留弹性。"
      >
        <div className="overflow-x-auto rounded-2xl border border-white/10">
          <table className="min-w-[920px] w-full text-sm">
            <thead className="bg-white/5 text-xs uppercase tracking-[0.15em] text-ink-300">
              <tr>
                <th className="p-3 text-left">编号</th>
                <th className="p-3 text-left">消纳路径</th>
                <th className="p-3 text-left">类别</th>
                <th className="p-3 text-right">电量 MWh</th>
                <th className="p-3 text-right">占比</th>
                <th className="p-3 text-right">单价 元/kWh</th>
                <th className="p-3 text-right">收入 万元</th>
                <th className="p-3 text-left">备注</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 font-mono text-xs">
              {consumptionPaths.map((c) => (
                <tr key={c.id} className="hover:bg-white/[0.02]">
                  <td className="p-3" style={{ color: c.color }}>{c.id}</td>
                  <td className="p-3 font-display text-white">{c.label}</td>
                  <td className="p-3 text-ink-200">{c.category}</td>
                  <td className="p-3 text-right text-white">{c.volumeMWh.toLocaleString()}</td>
                  <td className="p-3 text-right text-white">{c.share}%</td>
                  <td className="p-3 text-right text-solar-gold">{c.priceYuanPerKWh.toFixed(3)}</td>
                  <td className="p-3 text-right text-charge-green">{c.revenueWan.toLocaleString()}</td>
                  <td className="p-3 text-ink-300">{c.note}</td>
                </tr>
              ))}
            </tbody>
            <tfoot className="bg-white/[0.03] font-mono text-xs">
              <tr>
                <td className="p-3 text-solar-gold" colSpan={3}>合计</td>
                <td className="p-3 text-right text-solar-gold">{consumptionTotals.totalMWh.toLocaleString()}</td>
                <td className="p-3 text-right text-solar-gold">100%</td>
                <td className="p-3 text-right text-solar-gold">{consumptionTotals.weightedPrice}</td>
                <td className="p-3 text-right text-solar-gold">{consumptionTotals.totalRevenueWan.toLocaleString()}</td>
                <td className="p-3" />
              </tr>
            </tfoot>
          </table>
        </div>
      </Section>

      <Section
        eyebrow="数据中心绿电长协"
        title="2 家客户 · 97,152 MWh/年 · 15 年长协"
      >
        <div className="grid gap-3 lg:grid-cols-2">
          {dcCustomers.map((c) => (
            <div key={c.customer} className="surface flex flex-col gap-2 p-5">
              <h4 className="font-display text-base text-white">{c.customer}</h4>
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-2xl text-charge-green">{c.annualMWh.toLocaleString()}</span>
                <span className="text-xs text-ink-300">MWh/年 · {c.priceYuanPerKWh} 元/kWh · {c.term}</span>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="公路自用替代"
        title="L1 路径详解 · 31,500 MWh/年"
        description="公路自用替代是最高价值的消纳路径（0.735 元/kWh），覆盖 8 个 G110 主体工程用电点。"
      >
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {highwaySelfUse.map((h) => (
            <div key={h.point} className="surface flex flex-col gap-1 p-4">
              <p className="font-display text-sm text-white">{h.point}</p>
              <div className="flex items-baseline gap-2 font-mono text-xs text-ink-300">
                <span className="text-base text-solar-gold">{h.loadMW} MW</span>
                <span>·</span>
                <span className="text-wind-cyan">{h.annualMWh.toLocaleString()} MWh/年</span>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="电网安全校核"
        title="短路 · 谐波 · 功率因数 · 全部合规"
      >
        <div className="grid gap-6 lg:grid-cols-2">
          <div>
            <h3 className="font-display text-lg text-white mb-3">短路与稳定性</h3>
            <div className="overflow-x-auto rounded-xl border border-white/10">
              <table className="w-full text-xs font-mono">
                <thead className="bg-white/5 text-[10px] uppercase tracking-[0.15em] text-ink-300">
                  <tr>
                    <th className="p-2 text-left">校核点</th>
                    <th className="p-2 text-right">三相短路</th>
                    <th className="p-2 text-right">单相短路</th>
                    <th className="p-2 text-right">断路器</th>
                    <th className="p-2 text-center">校核</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {stabilityChecks.map((s) => (
                    <tr key={s.point}>
                      <td className="p-2 text-ink-100">{s.point}</td>
                      <td className="p-2 text-right text-white">{s.threePhaseScKa} kA</td>
                      <td className="p-2 text-right text-white">{s.singlePhaseScKa} kA</td>
                      <td className="p-2 text-right text-ink-200">{s.breaker}</td>
                      <td className="p-2 text-center">
                        {s.pass ? <CheckCircle2 className="inline size-4 text-charge-green" /> : '—'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div>
            <h3 className="font-display text-lg text-white mb-3">谐波与无功</h3>
            <div className="overflow-x-auto rounded-xl border border-white/10">
              <table className="w-full text-xs font-mono">
                <thead className="bg-white/5 text-[10px] uppercase tracking-[0.15em] text-ink-300">
                  <tr>
                    <th className="p-2 text-left">指标</th>
                    <th className="p-2 text-right">限值</th>
                    <th className="p-2 text-right">实测</th>
                    <th className="p-2 text-center">合规</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {harmonics.map((h) => (
                    <tr key={h.metric}>
                      <td className="p-2 text-ink-100">{h.metric}</td>
                      <td className="p-2 text-right text-ink-200">{h.limit}</td>
                      <td className="p-2 text-right text-charge-green">{h.actual}</td>
                      <td className="p-2 text-center">
                        {h.pass ? <CheckCircle2 className="inline size-4 text-charge-green" /> : '—'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
        <div className="mt-6 flex flex-wrap gap-2">
          <Badge tone="green">N-1 工况通过</Badge>
          <Badge tone="green">构网型储能 5 MW·s/MVA 惯量</Badge>
          <Badge tone="green">远期预留 220 kV 升级</Badge>
        </div>
      </Section>
    </>
  );
}
