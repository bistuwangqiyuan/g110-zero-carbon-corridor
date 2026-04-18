import { project } from '@/lib/data/project';
import { iconRegistry } from '@/components/icons/subsystem-icons';

export function PositioningGrid() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
      {project.positioning.map((p, i) => {
        const Icon = iconRegistry[p.icon as keyof typeof iconRegistry] ?? iconRegistry.national;
        return (
          <div
            key={p.level}
            className="surface flex flex-col gap-4 p-5"
            style={{ borderColor: i === 4 ? 'rgba(245,195,66,0.4)' : undefined }}
          >
            <div className="flex items-center gap-2.5">
              <span className="inline-flex size-9 items-center justify-center rounded-lg bg-solar-gold/10 text-solar-gold">
                <Icon size={18} />
              </span>
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-solar-gold">
                {p.level}
              </span>
            </div>
            <p className="text-sm leading-6 text-ink-100">{p.role}</p>
          </div>
        );
      })}
    </div>
  );
}
