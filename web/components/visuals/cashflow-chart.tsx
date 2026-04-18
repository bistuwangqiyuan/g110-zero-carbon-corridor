'use client';

import {
  Area,
  Bar,
  CartesianGrid,
  ComposedChart,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { cashflow25y } from '@/lib/data/financials';

export function CashflowChart({ height = 360 }: { height?: number }) {
  const data = cashflow25y.map((y) => ({
    year: y.year,
    netCF: y.capex + y.operatingCF,
    operatingCF: y.operatingCF,
    capex: y.capex,
    dscr: y.dscr ?? null,
  }));

  return (
    <div style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={data} margin={{ top: 16, right: 24, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="cf-area" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#28C172" stopOpacity={0.5} />
              <stop offset="100%" stopColor="#28C172" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="year" />
          <YAxis yAxisId="left" tickFormatter={(v) => `${(v / 10_000).toFixed(1)} 亿`} />
          <YAxis yAxisId="right" orientation="right" domain={[0, 3]} />
          <Tooltip
            formatter={(value: number, name) => {
              if (name === 'DSCR' || name === '偿债备付率') return [value?.toFixed(2), '偿债备付率'];
              return [`${value.toLocaleString('zh-CN')} 万元`, name as string];
            }}
            contentStyle={{ background: '#0B1B2B', border: '1px solid rgba(255,255,255,0.08)' }}
          />
          <Bar yAxisId="left" dataKey="capex" name="资本性支出" fill="#D9434A" opacity={0.85} />
          <Area
            yAxisId="left"
            type="monotone"
            dataKey="operatingCF"
            name="经营性现金流"
            stroke="#28C172"
            fill="url(#cf-area)"
            strokeWidth={2}
          />
          <Line
            yAxisId="right"
            type="monotone"
            dataKey="dscr"
            name="偿债备付率"
            stroke="#F5C342"
            strokeWidth={2}
            connectNulls
            dot={{ r: 3, fill: '#F5C342' }}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}
