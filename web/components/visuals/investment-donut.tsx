'use client';

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { investmentBreakdown } from '@/lib/data/financials';

const total = investmentBreakdown.reduce((sum, item) => sum + item.amountWan, 0);

export function InvestmentDonut({ height = 360 }: { height?: number }) {
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-center">
      <div className="relative" style={{ height }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={[...investmentBreakdown]}
              dataKey="amountWan"
              nameKey="label"
              innerRadius="58%"
              outerRadius="92%"
              stroke="#0B1B2B"
              strokeWidth={2}
              paddingAngle={1}
            >
              {investmentBreakdown.map((entry) => (
                <Cell key={entry.id} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              formatter={(value: number, name) => [
                `${value.toLocaleString('zh-CN')} 万元（${((value / total) * 100).toFixed(1)}%）`,
                name as string,
              ]}
              contentStyle={{ background: '#0B1B2B', border: '1px solid rgba(255,255,255,0.08)' }}
              labelStyle={{ color: '#fff' }}
            />
          </PieChart>
        </ResponsiveContainer>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-display text-3xl font-semibold text-white">
            7.11<span className="ml-1 text-sm text-ink-300">亿元</span>
          </span>
          <span className="text-[11px] uppercase tracking-[0.2em] text-ink-300">动态总投资</span>
          <span className="mt-1 text-[10px] text-ink-300/80">3.59 元/瓦 · 198 MW</span>
        </div>
      </div>
      <ul className="grid gap-2 text-sm">
        {investmentBreakdown.map((item) => (
          <li
            key={item.id}
            className="flex items-center justify-between gap-3 rounded-lg border border-white/5 bg-white/[0.02] px-3 py-2"
          >
            <span className="flex items-center gap-2.5">
              <span className="h-2.5 w-2.5 rounded-sm" style={{ background: item.color }} />
              <span className="text-white">{item.label}</span>
            </span>
            <span className="font-mono text-xs text-ink-200">
              {item.amountWan.toLocaleString('zh-CN')} 万 · {item.share}%
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
