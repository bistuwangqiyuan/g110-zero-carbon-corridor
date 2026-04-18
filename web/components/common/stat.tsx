import * as React from 'react';
import { cn } from '@/lib/utils';

interface StatProps {
  label: React.ReactNode;
  value: React.ReactNode;
  unit?: React.ReactNode;
  detail?: React.ReactNode;
  source?: string;
  accent?: 'gold' | 'cyan' | 'violet' | 'green' | 'silver';
  className?: string;
}

const accentMap = {
  gold: 'text-solar-gold',
  cyan: 'text-wind-cyan',
  violet: 'text-storage-violet',
  green: 'text-charge-green',
  silver: 'text-grid-silver',
} as const;

export function Stat({
  label,
  value,
  unit,
  detail,
  source,
  accent = 'gold',
  className,
}: StatProps) {
  return (
    <div
      className={cn(
        'group relative flex flex-col gap-2 rounded-xl border border-white/8 bg-white/[0.02] p-5 backdrop-blur-sm transition-colors hover:border-white/20',
        className,
      )}
    >
      <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-ink-300">{label}</p>
      <div className="flex items-baseline gap-2">
        <span
          className={cn('font-display text-3xl font-semibold leading-none lg:text-4xl', accentMap[accent])}
        >
          {value}
        </span>
        {unit ? <span className="text-sm font-medium text-ink-200">{unit}</span> : null}
      </div>
      {detail ? <p className="text-xs leading-5 text-ink-300">{detail}</p> : null}
      {source ? <p className="data-source mt-auto pt-2">{source}</p> : null}
    </div>
  );
}
