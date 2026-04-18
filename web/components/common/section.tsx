import * as React from 'react';
import { cn } from '@/lib/utils';

interface SectionProps extends Omit<React.HTMLAttributes<HTMLElement>, 'title'> {
  id?: string;
  eyebrow?: string;
  title?: React.ReactNode;
  description?: React.ReactNode;
  align?: 'left' | 'center';
  containerClassName?: string;
  containerSize?: 'narrow' | 'default' | 'wide';
  paddingY?: 'tight' | 'default' | 'loose';
}

export function Section({
  id,
  eyebrow,
  title,
  description,
  align = 'left',
  className,
  containerClassName,
  containerSize = 'default',
  paddingY = 'default',
  children,
  ...rest
}: SectionProps) {
  const alignClass = align === 'center' ? 'text-center mx-auto' : '';
  const padding =
    paddingY === 'tight'
      ? 'py-12 sm:py-16 lg:py-20'
      : paddingY === 'loose'
        ? 'py-20 sm:py-28 lg:py-36'
        : 'py-16 sm:py-20 lg:py-28';

  const containerClass =
    containerSize === 'narrow'
      ? 'container-narrow'
      : containerSize === 'wide'
        ? 'container-wide'
        : 'container-default';

  return (
    <section id={id} className={cn('relative', padding, className)} {...rest}>
      <div className={cn(containerClass, containerClassName)}>
        {(eyebrow || title || description) && (
          <header className={cn('mb-10 max-w-3xl', alignClass)}>
            {eyebrow ? <p className="eyebrow mb-3">{eyebrow}</p> : null}
            {title ? (
              <h2 className="font-display text-display-md font-medium tracking-tight text-white">
                {title}
              </h2>
            ) : null}
            {description ? (
              <p className="mt-4 text-base leading-7 text-ink-300 sm:text-lg">{description}</p>
            ) : null}
          </header>
        )}
        {children}
      </div>
    </section>
  );
}
