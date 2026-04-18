import { project } from '@/lib/data/project';

export function TopBar() {
  return (
    <div className="border-b border-white/5 bg-corridor-deep/80 text-[11px] font-mono uppercase tracking-[0.18em] text-ink-300 backdrop-blur-md">
      <div className="container-default flex h-9 items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="hidden h-1.5 w-1.5 animate-pulse-soft rounded-full bg-charge-green sm:inline-block" />
          <span className="hidden sm:inline">
            可研版本 {project.parties.feasibilityVersion}
          </span>
          <span className="sm:hidden">G110-RPV</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="hidden md:inline">特许经营 25 年（2028-10 → 2053-09）</span>
          <span className="text-solar-gold">NEXT GRID @ 2028-09</span>
        </div>
      </div>
    </div>
  );
}
