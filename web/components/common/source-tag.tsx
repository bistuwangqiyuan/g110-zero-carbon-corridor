import * as React from 'react';
import { cn } from '@/lib/utils';

export function SourceTag({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={cn('data-source inline-flex items-center gap-1', className)}>
      <span className="h-px w-3 bg-solar-gold/60" aria-hidden />
      <span>来源：{children}</span>
    </span>
  );
}
