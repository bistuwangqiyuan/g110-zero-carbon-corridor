'use client';

import { Bar, BarChart, CartesianGrid, Cell, LabelList, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { revenueLayers } from '@/lib/data/digital-twin';

export function RevenueStack({ height = 320 }: { height?: number }) {
  const data = revenueLayers.map((l) => ({
    name: l.name,
    value: l.amountWan,
    color: l.color,
    share: l.share,
  }));
  return (
    <div style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} layout="vertical" margin={{ top: 8, right: 60, left: 140, bottom: 8 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis type="number" tickFormatter={(v) => `${(v / 10_000).toFixed(1)} 亿`} />
          <YAxis dataKey="name" type="category" width={140} tick={{ fontSize: 11 }} />
          <Tooltip
            contentStyle={{ background: '#0B1B2B', border: '1px solid rgba(255,255,255,0.08)' }}
            formatter={(value: number, _n, ctx) => [
              `${value.toLocaleString('zh-CN')} 万元 · ${ctx.payload.share}%`,
              '年收入',
            ]}
          />
          <Bar dataKey="value" radius={[0, 6, 6, 0]}>
            {data.map((d) => (
              <Cell key={d.name} fill={d.color} />
            ))}
            <LabelList
              dataKey="value"
              position="right"
              formatter={(v: number) => `${v.toLocaleString('zh-CN')} 万`}
              fill="#A0B2C6"
              fontSize={11}
            />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
