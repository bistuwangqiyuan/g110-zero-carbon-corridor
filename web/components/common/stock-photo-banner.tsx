import Image from 'next/image';
import Link from 'next/link';
import type { SitePhoto } from '@/lib/data/site-media';
import { cn } from '@/lib/utils';

type Props = {
  photo: SitePhoto;
  className?: string;
  /** Tailwind aspect ratio e.g. aspect-[21/9] */
  aspectClassName?: string;
};

export function StockPhotoBanner({ photo, className, aspectClassName = 'aspect-[21/9]' }: Props) {
  return (
    <figure
      className={cn(
        'relative isolate overflow-hidden rounded-2xl border border-white/10 bg-corridor-night',
        className,
      )}
    >
      <div className={cn('relative w-full', aspectClassName)}>
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes="(max-width: 768px) 100vw, 1200px"
          className="object-cover"
          unoptimized
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-corridor-deep via-corridor-deep/35 to-corridor-deep/10"
          aria-hidden
        />
        <figcaption className="absolute inset-x-0 bottom-0 flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-[11px] leading-5 text-ink-200">
          <span>{photo.caption} · Picsum #{photo.picsumId}</span>
          <Link href="/media-credits/" className="shrink-0 underline-offset-2 hover:text-white">
            素材说明
          </Link>
        </figcaption>
      </div>
    </figure>
  );
}
