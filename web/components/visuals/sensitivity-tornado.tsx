'use client';

import {
  Bar,
  BarChart,
  Cell,
  LabelList,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { sensitivity } from '@/lib/data/financials';

export function SensitivityTornado({ height = 320 }: { height?: number }) {
  const baseline = 9.8;
  const data = sensitivity.factors.map((f) => {
    const [low, high] = f.irrSpan;
    return {
      factor: f.name,
      down: Math.min(low, high) - baseline,
      up: Math.max(low, high) - baseline,
      elasticity: f.elasticity,
    };
  });

  return (
    <div style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          layout="vertical"
          stackOffset="sign"
          margin={{ top: 16, right: 60, left: 80, bottom: 16 }}
        >
          <XAxis
            type="number"
            domain={[-3, 3]}
            tickFormatter={(v: number) => `${v > 0 ? '+' : ''}${v.toFixed(1)}%`}
          />
          <YAxis dataKey="factor" type="category" width={80} />
          <Tooltip
            formatter={(value: number) => [
              `${value > 0 ? '+' : ''}${value.toFixed(2)} pp`,
              'IRR 偏差',
            ]}
            contentStyle={{ background: '#0B1B2B', border: '1px solid rgba(255,255,255,0.08)' }}
          />
          <Bar dataKey="down" stackId="x" radius={[2, 0, 0, 2]}>
            {data.map((_, i) => (
              <Cell key={i} fill="#D9434A" />
            ))}
            <LabelList
              dataKey="down"
              position="left"
              formatter={(v: number) => `${v.toFixed(1)}%`}
              fill="#A0B2C6"
              fontSize={11}
            />
          </Bar>
          <Bar dataKey="up" stackId="x" radius={[0, 2, 2, 0]}>
            {data.map((_, i) => (
              <Cell key={i} fill="#28C172" />
            ))}
            <LabelList
              dataKey="up"
              position="right"
              formatter={(v: number) => `+${v.toFixed(1)}%`}
              fill="#A0B2C6"
              fontSize={11}
            />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
