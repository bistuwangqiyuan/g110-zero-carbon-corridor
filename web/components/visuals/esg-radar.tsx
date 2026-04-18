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
import { esgScores } from '@/lib/data/esg';

export function ESGRadar({ height = 320 }: { height?: number }) {
  const data = esgScores.sub.map((d) => ({ dimension: d.dimension, score: d.score }));
  return (
    <div style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart data={data} outerRadius="75%">
          <PolarGrid stroke="rgba(255,255,255,0.12)" />
          <PolarAngleAxis dataKey="dimension" />
          <PolarRadiusAxis domain={[0, 100]} tick={false} stroke="transparent" />
          <Radar
            name="评分"
            dataKey="score"
            stroke="#28C172"
            fill="#28C172"
            fillOpacity={0.25}
            strokeWidth={2}
          />
          <Tooltip
            contentStyle={{ background: '#0B1B2B', border: '1px solid rgba(255,255,255,0.08)' }}
            formatter={(value: number) => [`${value} / 100`, 'ESG 评分']}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
