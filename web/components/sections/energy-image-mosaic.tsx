import Image from 'next/image';
import Link from 'next/link';
import { homeMosaicPhotos } from '@/lib/data/site-media';

export function EnergyImageMosaic() {
  return (
    <section className="container-default py-12 sm:py-16" aria-labelledby="mosaic-heading">
      <div className="mb-8 max-w-3xl">
        <p id="mosaic-heading" className="eyebrow">
          视觉语境 · 能源走廊
        </p>
        <h2 className="mt-2 font-display text-display-sm font-medium text-white sm:text-display-md">
          地貌、基础设施、负荷与生态的多维语境
        </h2>
        <p className="mt-3 text-sm leading-7 text-ink-200 sm:text-base">
          下列摄影为<strong className="font-medium text-ink-100">氛围示意素材</strong>（非本项目现场），用于帮助访客建立
          「走廊型风光储充」的空间想象；工程边界、布置与指标以可研报告与批复文件为准。
        </p>
      </div>
      <div className="grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4">
        {homeMosaicPhotos.map((p) => (
          <figure
            key={p.src}
            className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-white/10 bg-corridor-night"
          >
            <Image
              src={p.src}
              alt={p.alt}
              fill
              sizes="(max-width: 640px) 50vw, 25vw"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              unoptimized
            />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-corridor-deep to-transparent px-3 py-2.5 text-[10px] text-ink-200 sm:text-xs">
              {p.caption}
            </figcaption>
          </figure>
        ))}
      </div>
      <p className="mt-4 text-center text-[11px] text-ink-400">
        素材来源与许可说明见{' '}
        <Link href="/media-credits/" className="text-solar-gold/90 underline-offset-2 hover:underline">
          摄影与示意图清单
        </Link>
        。
      </p>
    </section>
  );
}
