'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

export function NewsTicker({ items, className }: { items: readonly string[]; className?: string }) {
  return (
    <div
      className={cn(
        'relative flex w-full items-center gap-6 overflow-hidden whitespace-nowrap',
        className,
      )}
    >
      <span className="absolute left-0 top-0 z-10 h-full w-12 bg-gradient-to-r from-corridor-deep to-transparent" />
      <span className="absolute right-0 top-0 z-10 h-full w-12 bg-gradient-to-l from-corridor-deep to-transparent" />
      <div className="flex animate-marquee items-center gap-10">
        {[...items, ...items].map((it, i) => (
          <span
            key={`${it}-${i}`}
            className="inline-flex items-center gap-3 text-sm text-ink-200"
          >
            <span className="size-1.5 rounded-full bg-solar-gold" />
            {it}
          </span>
        ))}
      </div>
    </div>
  );
}
