import * as React from 'react';
import { cn } from '@/lib/utils';

interface PanelProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  title?: React.ReactNode;
  eyebrow?: React.ReactNode;
  accent?: 'gold' | 'cyan' | 'green' | 'violet' | 'silver';
  bodyClassName?: string;
}

const ACCENT_COLOR: Record<NonNullable<PanelProps['accent']>, string> = {
  gold: '#F5C342',
  cyan: '#4FB3CC',
  green: '#28C172',
  violet: '#8E5BD8',
  silver: '#B5BFC8',
};

export function Panel({
  title,
  eyebrow,
  accent = 'cyan',
  className,
  bodyClassName,
  children,
  ...rest
}: PanelProps) {
  const color = ACCENT_COLOR[accent];
  return (
    <div
      className={cn(
        'group relative flex h-full min-h-0 flex-col overflow-hidden rounded-xl border border-white/10 bg-corridor-night/60 backdrop-blur-sm shadow-elevate',
        className,
      )}
      {...rest}
    >
      {/* corner accents */}
      <span
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 h-3 w-3 border-l border-t"
        style={{ borderColor: color }}
      />
      <span
        aria-hidden
        className="pointer-events-none absolute right-0 top-0 h-3 w-3 border-r border-t"
        style={{ borderColor: color }}
      />
      <span
        aria-hidden
        className="pointer-events-none absolute left-0 bottom-0 h-3 w-3 border-l border-b"
        style={{ borderColor: color }}
      />
      <span
        aria-hidden
        className="pointer-events-none absolute right-0 bottom-0 h-3 w-3 border-r border-b"
        style={{ borderColor: color }}
      />

      {(title || eyebrow) && (
        <header className="flex items-center justify-between border-b border-white/5 px-4 py-2.5">
          <div className="flex items-center gap-2">
            <span
              aria-hidden
              className="h-3 w-1 rounded-sm"
              style={{ backgroundColor: color, boxShadow: `0 0 8px ${color}` }}
            />
            {title ? (
              <h3 className="font-display text-sm font-medium tracking-wide text-white">{title}</h3>
            ) : null}
          </div>
          {eyebrow ? (
            <span
              className="font-mono text-[10px] uppercase tracking-[0.2em]"
              style={{ color }}
            >
              {eyebrow}
            </span>
          ) : null}
        </header>
      )}

      <div className={cn('flex flex-1 min-h-0 flex-col', bodyClassName)}>{children}</div>
    </div>
  );
}
