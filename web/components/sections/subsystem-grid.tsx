import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { subsystems } from '@/lib/data/subsystems';
import { iconRegistry } from '@/components/icons/subsystem-icons';
import { cn } from '@/lib/utils';

export function SubsystemGrid() {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
      {subsystems.map((s) => {
        const Icon = iconRegistry[s.icon as keyof typeof iconRegistry] ?? iconRegistry.solar;
        return (
          <Link
            key={s.id}
            href={`/scheme/${s.slug}/`}
            className="group surface-raised relative flex flex-col gap-4 p-6 transition-transform hover:-translate-y-1"
          >
            <div className="flex items-center justify-between">
              <span
                className={cn(
                  'inline-flex size-12 items-center justify-center rounded-xl border border-white/10',
                )}
                style={{ background: `${s.themeColor}1A`, color: s.themeColor }}
              >
                <Icon size={26} />
              </span>
              <ArrowUpRight className="size-4 text-ink-300 transition-colors group-hover:text-white" />
            </div>
            <div>
              <h3 className="font-display text-xl font-medium text-white">{s.title}</h3>
              <p className="mt-1 text-xs text-ink-300">{s.subtitle}</p>
            </div>
            <p className="text-sm leading-6 text-ink-200">{s.summary}</p>
            <div className="mt-auto flex flex-wrap gap-x-4 gap-y-1 border-t border-white/5 pt-3 text-[11px] font-mono text-ink-300">
              <span>装机 <span className="text-white">{s.capacity}</span></span>
              <span>投资 <span className="text-white">{s.capex}</span></span>
              {s.annualOutput ? (
                <span>年发电 <span className="text-white">{s.annualOutput}</span></span>
              ) : null}
            </div>
          </Link>
        );
      })}
    </div>
  );
}
