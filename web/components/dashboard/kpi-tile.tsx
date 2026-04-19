'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

interface KpiTileProps {
  label: string;
  value: number | string;
  unit?: string;
  decimals?: number;
  detail?: string;
  /** baseline jitter range as fraction of value, e.g. 0.001 = 0.1% */
  jitter?: number;
  accent?: 'gold' | 'cyan' | 'green' | 'violet' | 'silver';
  className?: string;
  /** Tick interval in ms */
  tickMs?: number;
}

const ACCENT: Record<NonNullable<KpiTileProps['accent']>, string> = {
  gold: '#F5C342',
  cyan: '#4FB3CC',
  green: '#28C172',
  violet: '#8E5BD8',
  silver: '#B5BFC8',
};

export function KpiTile({
  label,
  value,
  unit,
  decimals = 0,
  detail,
  jitter,
  accent = 'cyan',
  className,
  tickMs = 4000,
}: KpiTileProps) {
  const isNumeric = typeof value === 'number';
  const baseValue = isNumeric ? (value as number) : 0;
  const [display, setDisplay] = React.useState<number>(baseValue);

  React.useEffect(() => {
    if (!isNumeric) return;
    if (!jitter) {
      setDisplay(baseValue);
      return;
    }
    const start = performance.now();
    let raf = 0;
    const initial = baseValue * (1 - jitter * 0.6);
    const ramp = (now: number) => {
      const t = Math.min(1, (now - start) / 1400);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(initial + (baseValue - initial) * eased);
      if (t < 1) raf = requestAnimationFrame(ramp);
    };
    raf = requestAnimationFrame(ramp);

    const id = window.setInterval(() => {
      const delta = (Math.random() * 2 - 1) * jitter * baseValue;
      setDisplay(baseValue + delta);
    }, tickMs);

    return () => {
      cancelAnimationFrame(raf);
      window.clearInterval(id);
    };
  }, [isNumeric, baseValue, jitter, tickMs]);

  const color = ACCENT[accent];
  const formatted = isNumeric
    ? display.toLocaleString('zh-CN', {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })
    : (value as string);

  return (
    <div
      className={cn(
        'relative flex flex-col gap-1.5 rounded-lg border border-white/5 bg-corridor-deep/40 px-4 py-3.5 transition-colors hover:border-white/10',
        className,
      )}
    >
      <span
        aria-hidden
        className="absolute left-0 top-1/2 h-8 w-0.5 -translate-y-1/2 rounded-r"
        style={{ backgroundColor: color, boxShadow: `0 0 12px ${color}` }}
      />
      <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-ink-300">{label}</p>
      <div className="flex items-baseline gap-1.5">
        <span
          className="font-display text-3xl font-semibold tabular-nums leading-none xl:text-4xl"
          style={{ color }}
        >
          {formatted}
        </span>
        {unit ? <span className="text-xs text-ink-300">{unit}</span> : null}
      </div>
      {detail ? <p className="text-[11px] leading-5 text-ink-400">{detail}</p> : null}
    </div>
  );
}
