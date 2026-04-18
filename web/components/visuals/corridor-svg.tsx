'use client';

import { motion } from 'framer-motion';
import { corridorSegments } from '@/lib/data/resources';
import { project } from '@/lib/data/project';

const SEGMENT_COLORS: Record<string, string> = {
  S1: '#F5C342',
  S2: '#E89A2C',
  S3: '#8E5BD8',
  S4: '#4FB3CC',
  S5: '#21A865',
  S6: '#2C6587',
};

const TOTAL = 60.777;

const NODES = [
  { km: 0, label: 'K0 北辛堡' },
  { km: 3, label: 'K3 1# 升压站' },
  { km: 12, label: 'K10-12 黄土窑（避让）' },
  { km: 22, label: 'K22 8.4 km 特长隧道入口' },
  { km: 28, label: 'K28 服务区主站' },
  { km: 31, label: 'K31 隧道出口' },
  { km: 42, label: 'K42 中山顶部 MT-04' },
  { km: 48, label: 'K48 2# 升压站' },
  { km: 60.777, label: 'K60.777 下花园终点' },
];

interface CorridorSVGProps {
  height?: number;
  showNodes?: boolean;
  className?: string;
}

export function CorridorSVG({ height = 220, showNodes = true, className }: CorridorSVGProps) {
  const padX = 40;
  const widthVB = 1200;
  const heightVB = height;
  const usable = widthVB - padX * 2;

  let cursor = padX;
  const segs = corridorSegments.map((s) => {
    const w = (s.lengthKm / TOTAL) * usable;
    const x = cursor;
    cursor += w;
    return { ...s, x, w };
  });

  return (
    <div className={className}>
      <svg
        viewBox={`0 0 ${widthVB} ${heightVB}`}
        className="h-auto w-full"
        role="img"
        aria-label="G110 60.777 公里走廊纵断面"
      >
        <defs>
          <linearGradient id="corridor-glow" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#F5C342" stopOpacity="0.2" />
            <stop offset="50%" stopColor="#4FB3CC" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#F5C342" stopOpacity="0.2" />
          </linearGradient>
        </defs>

        <motion.line
          x1={padX}
          y1={heightVB / 2}
          x2={widthVB - padX}
          y2={heightVB / 2}
          stroke="url(#corridor-glow)"
          strokeWidth={1.5}
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.2 }}
          viewport={{ once: true }}
        />

        {segs.map((s, idx) => {
          const subgradeY = heightVB / 2 + 14;
          const bridgeY = heightVB / 2 + 28;
          const tunnelY = heightVB / 2 + 42;
          const subgradeRatio = s.subgradeKm / s.lengthKm;
          const bridgeRatio = s.bridgeKm / s.lengthKm;
          const tunnelRatio = s.tunnelKm / s.lengthKm;
          return (
            <g key={s.id}>
              <motion.rect
                x={s.x}
                y={heightVB / 2 - 8}
                width={s.w}
                height={6}
                fill={SEGMENT_COLORS[s.id] ?? '#506478'}
                rx={1.5}
                initial={{ opacity: 0, y: heightVB / 2 - 4 }}
                whileInView={{ opacity: 0.85, y: heightVB / 2 - 8 }}
                transition={{ duration: 0.7, delay: 0.1 + idx * 0.07 }}
                viewport={{ once: true }}
              />
              <text
                x={s.x + s.w / 2}
                y={28}
                textAnchor="middle"
                className="fill-white"
                style={{ fontFamily: 'JetBrains Mono', fontSize: 10, letterSpacing: 1 }}
              >
                {s.id} · {s.pile}
              </text>
              <text
                x={s.x + s.w / 2}
                y={42}
                textAnchor="middle"
                className="fill-ink-300"
                style={{ fontSize: 9 }}
              >
                {s.lengthKm.toFixed(1)} km
              </text>
              {/* sub-stack */}
              <rect x={s.x} y={subgradeY} width={s.w * subgradeRatio} height={3} fill="#A6CFDB" opacity={0.85} />
              <rect
                x={s.x + s.w * subgradeRatio}
                y={subgradeY}
                width={s.w * bridgeRatio}
                height={3}
                fill="#F5C342"
                opacity={0.85}
              />
              <rect
                x={s.x + s.w * (subgradeRatio + bridgeRatio)}
                y={subgradeY}
                width={s.w * tunnelRatio}
                height={3}
                fill="#506478"
                opacity={0.85}
              />
              <text
                x={s.x + s.w / 2}
                y={bridgeY + 12}
                textAnchor="middle"
                className="fill-ink-300"
                style={{ fontSize: 9 }}
              >
                {`路 ${s.subgradeKm.toFixed(1)} · 桥 ${s.bridgeKm.toFixed(1)} · 隧 ${s.tunnelKm.toFixed(1)}`}
              </text>
              <text
                x={s.x + s.w / 2}
                y={tunnelY + 22}
                textAnchor="middle"
                className="fill-ink-300/80"
                style={{ fontSize: 9 }}
              >
                {s.terrain}
              </text>
            </g>
          );
        })}

        {showNodes &&
          NODES.map((n, i) => {
            const x = padX + (n.km / TOTAL) * usable;
            return (
              <g key={n.label}>
                <line
                  x1={x}
                  y1={heightVB / 2 - 14}
                  x2={x}
                  y2={heightVB / 2 - 26}
                  stroke="#F5C342"
                  strokeWidth={1}
                  opacity={0.6}
                />
                <circle cx={x} cy={heightVB / 2 - 28} r={3} fill="#F5C342" />
                <text
                  x={x}
                  y={heightVB / 2 - 34}
                  textAnchor={i === 0 ? 'start' : i === NODES.length - 1 ? 'end' : 'middle'}
                  className="fill-white"
                  style={{ fontSize: 9 }}
                >
                  {n.label}
                </text>
              </g>
            );
          })}
      </svg>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-[11px] text-ink-300">
        <div className="flex items-center gap-3">
          <Legend color="#A6CFDB" label="路基" />
          <Legend color="#F5C342" label="桥梁" />
          <Legend color="#506478" label="隧道" />
        </div>
        <div className="font-mono">
          全长 {TOTAL} km · 路基 {project.corridor.subgradeKm} km · 桥隧 {project.corridor.bridgeTunnelKm} km
        </div>
      </div>
    </div>
  );
}

function Legend({ color, label }: { color: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span className="h-2.5 w-4 rounded-sm" style={{ background: color }} />
      <span>{label}</span>
    </span>
  );
}
