'use client';

import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { scenarios } from '@/lib/data/financials';
import { Card } from '@/components/ui/card';

const SCENARIO_COLORS: Record<string, string> = {
  baseline: '#4FB3CC',
  aggressive: '#F5C342',
  extreme: '#28C172',
};

const METRIC_OPTIONS = [
  { key: 'projectIRR', label: '项目税后 IRR (%)', accessor: (s: typeof scenarios[number]) => s.projectIRR, max: 18 },
  { key: 'equityIRR', label: '资本金 IRR (%)', accessor: (s: typeof scenarios[number]) => s.equityIRR, max: 30 },
  { key: 'paybackYears', label: '动态回收期（年）', accessor: (s: typeof scenarios[number]) => s.paybackYears, max: 10 },
  { key: 'lcoe', label: '综合 LCOE (元/kWh)', accessor: (s: typeof scenarios[number]) => s.lcoe, max: 0.3 },
] as const;

export function ScenarioComparison() {
  return (
    <div className="space-y-8">
      <div className="grid gap-6 lg:grid-cols-2">
        {METRIC_OPTIONS.map((m) => {
          const data = scenarios.map((s) => ({
            name: s.label,
            value: m.accessor(s),
            id: s.id,
          }));
          return (
            <Card key={m.key} className="bg-white/[0.02]">
              <h3 className="mb-3 text-sm font-medium text-white">{m.label}</h3>
              <div style={{ height: 220 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data} margin={{ top: 16, right: 16, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis domain={[0, m.max]} />
                    <Tooltip
                      formatter={(value: number) => [`${value}`, m.label]}
                      contentStyle={{ background: '#0B1B2B', border: '1px solid rgba(255,255,255,0.08)' }}
                    />
                    <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                      {data.map((d) => (
                        <Cell key={d.id} fill={SCENARIO_COLORS[d.id] ?? '#506478'} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </Card>
          );
        })}
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="text-left text-ink-300">
            <tr className="border-b border-white/10">
              <th className="px-3 py-3 font-medium">指标</th>
              {scenarios.map((s) => (
                <th key={s.id} className="px-3 py-3 font-medium">
                  <span style={{ color: SCENARIO_COLORS[s.id] }}>{s.label}</span>
                  <span className="block text-[10px] text-ink-300">{s.tagline}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="font-mono text-[12px]">
            <Row label="动态总投资（万元）">{scenarios.map((s) => s.investment.toLocaleString())}</Row>
            <Row label="年综合收入（万元）">{scenarios.map((s) => s.revenue.toLocaleString())}</Row>
            <Row label="年税前利润（万元）">{scenarios.map((s) => s.preTaxProfit.toLocaleString())}</Row>
            <Row label="项目税后 IRR">{scenarios.map((s) => `${s.projectIRR}%`)}</Row>
            <Row label="资本金 IRR">{scenarios.map((s) => `${s.equityIRR}%`)}</Row>
            <Row label="动态回收期">{scenarios.map((s) => `${s.paybackYears} 年`)}</Row>
            <Row label="综合 LCOE">{scenarios.map((s) => `${s.lcoe} 元/kWh`)}</Row>
            <Row label="25 年 NPV @ 8%">
              {scenarios.map((s) => `${(s.npv25y8pct / 10_000).toFixed(2)} 亿元`)}
            </Row>
            <Row label="25 年累计净利">
              {scenarios.map((s) => `${(s.cumulativeProfit25y / 10_000).toFixed(2)} 亿元`)}
            </Row>
            <Row label="最低偿债备付率">{scenarios.map((s) => s.minDSCR.toFixed(2))}</Row>
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Row({ label, children }: { label: string; children: (string | number)[] }) {
  return (
    <tr className="border-b border-white/5 hover:bg-white/[0.02]">
      <td className="px-3 py-2.5 text-white">{label}</td>
      {children.map((v, i) => (
        <td key={i} className="px-3 py-2.5 text-ink-100">
          {v}
        </td>
      ))}
    </tr>
  );
}
