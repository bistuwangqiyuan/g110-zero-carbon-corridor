import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium tracking-wide transition-colors',
  {
    variants: {
      tone: {
        gold: 'bg-solar-gold/15 text-solar-gold border border-solar-gold/30',
        cyan: 'bg-wind-cyan/15 text-wind-mist border border-wind-cyan/30',
        violet: 'bg-storage-violet/15 text-storage-violet border border-storage-violet/30',
        green: 'bg-charge-green/15 text-charge-green border border-charge-green/30',
        silver: 'bg-grid-silver/10 text-grid-silver border border-grid-silver/30',
        red: 'bg-risk-red/15 text-risk-red border border-risk-red/30',
        amber: 'bg-risk-amber/15 text-risk-amber border border-risk-amber/30',
        muted: 'bg-white/5 text-ink-300 border border-white/10',
      },
    },
    defaultVariants: { tone: 'muted' },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, tone, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ tone, className }))} {...props} />;
}
