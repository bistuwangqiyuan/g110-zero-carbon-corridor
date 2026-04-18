'use client';

import { useMemo, useState } from 'react';
import { risks, riskLevelOf, type RiskLevel } from '@/lib/data/risks';
import { cn } from '@/lib/utils';

const COLOR: Record<RiskLevel, string> = {
  red: 'bg-risk-red/30 border-risk-red/50 text-risk-red',
  amber: 'bg-risk-amber/25 border-risk-amber/40 text-risk-amber',
  green: 'bg-charge-green/20 border-charge-green/40 text-charge-green',
};

export function RiskHeatmap() {
  const [phase, setPhase] = useState<'before' | 'after'>('before');

  const cells = useMemo(() => {
    const map = new Map<string, typeof risks[number][]>();
    risks.forEach((r) => {
      const p = phase === 'before' ? r.probabilityBefore : r.probabilityAfter;
      const i = phase === 'before' ? r.impactBefore : r.impactAfter;
      const k = `${p}-${i}`;
      const arr = map.get(k) ?? [];
      arr.push(r);
      map.set(k, arr);
    });
    return map;
  }, [phase]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-full border border-white/10 bg-white/5 p-1 text-sm">
          <button
            type="button"
            onClick={() => setPhase('before')}
            className={cn(
              'rounded-full px-4 py-1.5 transition',
              phase === 'before' ? 'bg-risk-red/30 text-white' : 'text-ink-300',
            )}
          >
            缓释前
          </button>
          <button
            type="button"
            onClick={() => setPhase('after')}
            className={cn(
              'rounded-full px-4 py-1.5 transition',
              phase === 'after' ? 'bg-charge-green/30 text-white' : 'text-ink-300',
            )}
          >
            缓释后
          </button>
        </div>
        <div className="flex items-center gap-3 text-xs text-ink-300">
          <Legend tone="green" label="低风险（< 6）" />
          <Legend tone="amber" label="中风险（6-11）" />
          <Legend tone="red" label="高风险（≥ 12）" />
        </div>
      </div>

      <div className="overflow-x-auto">
        <div className="min-w-[640px]">
          <div className="grid grid-cols-[60px_repeat(5,_1fr)] gap-2 text-[11px] font-mono text-ink-300">
            <div />
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="text-center">
                影响 {i}
              </div>
            ))}
            {[5, 4, 3, 2, 1].map((p) => (
              <RowGroup key={p} probability={p} cells={cells} />
            ))}
            <div />
            <div className="col-span-5 text-center">概率（自上而下 5→1）</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function RowGroup({
  probability,
  cells,
}: {
  probability: number;
  cells: Map<string, typeof risks[number][]>;
}) {
  return (
    <>
      <div className="flex items-center justify-end pr-2 text-[11px] font-mono text-ink-300">
        概率 {probability}
      </div>
      {[1, 2, 3, 4, 5].map((impact) => {
        const list = cells.get(`${probability}-${impact}`) ?? [];
        const level = riskLevelOf(probability, impact);
        return (
          <div
            key={impact}
            className={cn(
              'min-h-[80px] rounded-lg border p-2 text-[11px] transition',
              COLOR[level],
              list.length === 0 && 'opacity-25',
            )}
            title={list.map((r) => r.title).join(' / ')}
          >
            {list.length > 0 ? (
              <div className="flex flex-wrap gap-1">
                {list.map((r) => (
                  <span
                    key={r.id}
                    className="rounded-full border border-current/40 bg-corridor-deep/50 px-1.5 py-0.5 font-mono text-[10px]"
                  >
                    {r.id}
                  </span>
                ))}
              </div>
            ) : (
              <span className="text-current/50">—</span>
            )}
          </div>
        );
      })}
    </>
  );
}

function Legend({ tone, label }: { tone: RiskLevel; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span className={cn('inline-block h-2.5 w-2.5 rounded-sm', COLOR[tone])} />
      {label}
    </span>
  );
}
