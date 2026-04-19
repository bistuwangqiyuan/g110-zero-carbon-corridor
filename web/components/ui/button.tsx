import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

/**
 * Minimal server-safe Slot implementation (no refs, no @radix-ui/react-slot dep).
 * When asChild is true, merges Button's className/props onto the single child element.
 * Refs are intentionally not forwarded to keep this component server-component compatible.
 */
function Slot({ children, className, ...rest }: React.HTMLAttributes<HTMLElement>) {
  if (!React.isValidElement(children)) return null;
  const child = children as React.ReactElement<{ className?: string }>;
  return React.cloneElement(child, {
    ...rest,
    className: cn(className, child.props.className),
  } as React.Attributes & Record<string, unknown>);
}

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium transition-all focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        primary:
          'bg-solar-gold text-corridor-deep hover:bg-solar-amber hover:shadow-glow active:scale-[0.98]',
        secondary:
          'border border-wind-cyan/40 bg-wind-cyan/5 text-wind-mist hover:bg-wind-cyan/15 hover:border-wind-cyan/70',
        ghost: 'text-ink-100 hover:bg-white/5',
        link: 'text-solar-gold underline-offset-4 hover:underline px-0',
        outline:
          'border border-white/15 text-ink-100 hover:border-solar-gold/60 hover:text-solar-gold bg-transparent',
      },
      size: {
        sm: 'h-9 px-4 text-sm',
        md: 'h-11 px-6 text-sm',
        lg: 'h-12 px-7 text-base',
        xl: 'h-14 px-9 text-base',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: ButtonProps) {
  const classes = cn(buttonVariants({ variant, size, className }));
  if (asChild) {
    return <Slot className={classes} {...(props as React.HTMLAttributes<HTMLElement>)} />;
  }
  return <button className={classes} {...props} />;
}
Button.displayName = 'Button';

export { buttonVariants };
