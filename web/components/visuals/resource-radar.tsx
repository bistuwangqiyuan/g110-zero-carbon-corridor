'use client';

import {
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';
import { corridorSegments } from '@/lib/data/resources';

export function ResourceRadar({ height = 360 }: { height?: number }) {
  const data = corridorSegments.map((s) => ({
    segment: `${s.id} ${s.pile}`,
    wind: s.windRating * 20,
    solar: s.solarRating * 20,
  }));
  return (
    <div style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart data={data} outerRadius="72%">
          <PolarGrid stroke="rgba(255,255,255,0.12)" />
          <PolarAngleAxis dataKey="segment" tick={{ fontSize: 10 }} />
          <PolarRadiusAxis domain={[0, 100]} tick={false} stroke="transparent" />
          <Radar
            name="风资源（评级×20）"
            dataKey="wind"
            stroke="#4FB3CC"
            fill="#4FB3CC"
            fillOpacity={0.2}
          />
          <Radar
            name="光资源（评级×20）"
            dataKey="solar"
            stroke="#F5C342"
            fill="#F5C342"
            fillOpacity={0.18}
          />
          <Tooltip
            contentStyle={{ background: '#0B1B2B', border: '1px solid rgba(255,255,255,0.08)' }}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
