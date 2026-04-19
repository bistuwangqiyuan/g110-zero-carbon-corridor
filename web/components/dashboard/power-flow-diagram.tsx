'use client';

import { motion } from 'framer-motion';

export function PowerFlowDiagram({ height = 220 }: { height?: number }) {
  return (
    <svg
      viewBox="0 0 600 220"
      className="h-auto w-full"
      style={{ maxHeight: height }}
      role="img"
      aria-label="电源—汇流—负荷潮流示意"
    >
      <defs>
        <linearGradient id="flow-gold" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#F5C342" stopOpacity="0" />
          <stop offset="100%" stopColor="#F5C342" stopOpacity="1" />
        </linearGradient>
        <linearGradient id="flow-cyan" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#4FB3CC" stopOpacity="0" />
          <stop offset="100%" stopColor="#4FB3CC" stopOpacity="1" />
        </linearGradient>
        <linearGradient id="flow-violet" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#8E5BD8" stopOpacity="0" />
          <stop offset="100%" stopColor="#8E5BD8" stopOpacity="1" />
        </linearGradient>
        <linearGradient id="flow-out-grid" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#B5BFC8" stopOpacity="1" />
          <stop offset="100%" stopColor="#B5BFC8" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="flow-out-charge" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#28C172" stopOpacity="1" />
          <stop offset="100%" stopColor="#28C172" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="bus-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#F5C342" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#F5C342" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* SOURCES (left) */}
      <Source x={20} y={40} color="#F5C342" label="光伏" sub="80 MWp" />
      <Source x={20} y={100} color="#4FB3CC" label="风电" sub="100 MW" />
      <Source x={20} y={160} color="#8E5BD8" label="储能" sub="18 MW / 36 MWh" />

      {/* lines source → bus */}
      <FlowLine d="M 130 50 C 200 50, 220 110, 290 110" stroke="url(#flow-gold)" delay={0} />
      <FlowLine d="M 130 110 L 290 110" stroke="url(#flow-cyan)" delay={0.2} />
      <FlowLine d="M 130 170 C 200 170, 220 110, 290 110" stroke="url(#flow-violet)" delay={0.4} />

      {/* BUS in center */}
      <g>
        <ellipse cx="320" cy="110" rx="80" ry="80" fill="url(#bus-glow)" />
        <circle cx="320" cy="110" r="38" fill="#0B1B2B" stroke="#F5C342" strokeWidth="1.5" />
        <text
          x="320"
          y="104"
          textAnchor="middle"
          className="fill-white"
          style={{ fontFamily: 'JetBrains Mono', fontSize: 11, letterSpacing: 1 }}
        >
          BUS
        </text>
        <text
          x="320"
          y="120"
          textAnchor="middle"
          className="fill-solar-gold"
          style={{ fontFamily: 'JetBrains Mono', fontSize: 11, letterSpacing: 1 }}
        >
          110 kV
        </text>
        <motion.circle
          cx="320"
          cy="110"
          r="46"
          fill="none"
          stroke="#F5C342"
          strokeOpacity="0.4"
          strokeWidth="1"
          initial={{ scale: 0.9, opacity: 0.6 }}
          animate={{ scale: [0.9, 1.15, 0.9], opacity: [0.6, 0, 0.6] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeOut' }}
          style={{ transformOrigin: '320px 110px' }}
        />
      </g>

      {/* lines bus → loads */}
      <FlowLine d="M 358 90 C 420 60, 450 30, 510 36" stroke="url(#flow-out-grid)" delay={0.1} />
      <FlowLine d="M 358 110 L 510 110" stroke="url(#flow-out-grid)" delay={0.25} />
      <FlowLine d="M 358 130 C 420 160, 450 184, 510 184" stroke="url(#flow-out-charge)" delay={0.4} />

      {/* LOADS (right) */}
      <Load x={510} y={20} color="#B5BFC8" label="电网上网" sub="172 MW · 60%" />
      <Load x={510} y={94} color="#B5BFC8" label="自用替代" sub="21 MW · 40%" />
      <Load x={510} y={168} color="#28C172" label="充换电网络" sub="5 MW · 5 站" />
    </svg>
  );
}

function Source({ x, y, color, label, sub }: { x: number; y: number; color: string; label: string; sub: string }) {
  return (
    <g>
      <rect x={x} y={y - 16} width={110} height={32} rx={6} fill="#102942" stroke={color} strokeOpacity={0.6} />
      <circle cx={x + 14} cy={y} r={5} fill={color} />
      <text x={x + 28} y={y - 1} className="fill-white" style={{ fontFamily: 'Noto Sans SC', fontSize: 11 }}>
        {label}
      </text>
      <text x={x + 28} y={y + 12} className="fill-ink-300" style={{ fontFamily: 'JetBrains Mono', fontSize: 9 }}>
        {sub}
      </text>
    </g>
  );
}

function Load({ x, y, color, label, sub }: { x: number; y: number; color: string; label: string; sub: string }) {
  return (
    <g>
      <rect x={x} y={y} width={80} height={32} rx={6} fill="#102942" stroke={color} strokeOpacity={0.6} />
      <text x={x + 6} y={y + 14} className="fill-white" style={{ fontFamily: 'Noto Sans SC', fontSize: 10 }}>
        {label}
      </text>
      <text
        x={x + 6}
        y={y + 25}
        className="fill-ink-300"
        style={{ fontFamily: 'JetBrains Mono', fontSize: 9 }}
      >
        {sub}
      </text>
    </g>
  );
}

function FlowLine({ d, stroke, delay = 0 }: { d: string; stroke: string; delay?: number }) {
  return (
    <g>
      <path d={d} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1.2" />
      <motion.path
        d={d}
        fill="none"
        stroke={stroke}
        strokeWidth="1.6"
        strokeDasharray="6 6"
        initial={{ strokeDashoffset: 80 }}
        animate={{ strokeDashoffset: 0 }}
        transition={{ duration: 2.4, repeat: Infinity, ease: 'linear', delay }}
      />
    </g>
  );
}
