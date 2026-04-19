import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Section } from '@/components/common/section';
import { Stat } from '@/components/common/stat';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { subsystems, workgroups } from '@/lib/data/subsystems';
import { iconRegistry } from '@/components/icons/subsystem-icons';
import { StockPhotoBanner } from '@/components/common/stock-photo-banner';
import { subsystemHeroPhoto, subsystemIllustration } from '@/lib/data/site-media';

export function generateStaticParams() {
  return subsystems.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const sub = subsystems.find((s) => s.slug === params.slug);
  if (!sub) return { title: '子系统未找到' };
  return {
    title: `${sub.title} · ${sub.subtitle}`,
    description: sub.summary,
  };
}

export default function SubsystemPage({ params }: { params: { slug: string } }) {
  const sub = subsystems.find((s) => s.slug === params.slug);
  if (!sub) notFound();

  const idx = subsystems.findIndex((s) => s.slug === params.slug);
  const prev = subsystems[idx - 1];
  const next = subsystems[idx + 1];

  const Icon = iconRegistry[sub.icon as keyof typeof iconRegistry] ?? iconRegistry.solar;

  const relatedWGS = workgroups.filter((w) =>
    sub.id === 'solar'
      ? ['WGS-1', 'WGS-2', 'WGS-3', 'WGS-4'].includes(w.id)
      : sub.id === 'wind'
        ? ['WGS-5', 'WGS-6'].includes(w.id)
        : sub.id === 'storage'
          ? ['WGS-7'].includes(w.id)
          : sub.id === 'charging'
            ? ['WGS-8'].includes(w.id)
            : sub.id === 'lighting'
              ? ['WGS-9'].includes(w.id)
              : sub.id === 'grid-tie'
                ? ['WGS-10', 'WGS-11'].includes(w.id)
                : false,
  );

  return (
    <>
      <Section paddingY="tight">
        <Link href="/scheme/" className="mb-6 inline-flex items-center gap-2 text-sm text-ink-300 hover:text-white">
          <ArrowLeft className="size-4" /> 返回工程方案总览
        </Link>
        <div className="surface-raised relative overflow-hidden p-8 sm:p-12">
          <div
            className="absolute inset-0 opacity-30"
            aria-hidden
            style={{
              background: `radial-gradient(circle at 30% 0%, ${sub.themeColor}40, transparent 60%)`,
            }}
          />
          <div className="relative grid gap-8 lg:grid-cols-[auto_1fr_auto] lg:items-start">
            <div
              className="inline-flex size-20 items-center justify-center rounded-2xl border border-white/10"
              style={{ background: `${sub.themeColor}1F`, color: sub.themeColor }}
            >
              <Icon size={44} />
            </div>
            <div>
              <p className="eyebrow">{sub.subtitle}</p>
              <h1 className="mt-2 font-display text-display-lg font-medium text-white">{sub.title}</h1>
              <p className="mt-4 max-w-3xl text-base leading-7 text-ink-200">{sub.summary}</p>
            </div>
            <div className="flex shrink-0 flex-col gap-2 text-right font-mono text-sm">
              <div>
                <span className="text-ink-300">装机</span>
                <div className="font-display text-2xl text-white">{sub.capacity}</div>
              </div>
              <div>
                <span className="text-ink-300">投资</span>
                <div className="font-display text-2xl text-white">{sub.capex}</div>
              </div>
              {sub.annualOutput ? (
                <div>
                  <span className="text-ink-300">年发电</span>
                  <div className="font-display text-xl text-white">{sub.annualOutput}</div>
                </div>
              ) : null}
            </div>
          </div>
        </div>
        <StockPhotoBanner
          photo={subsystemHeroPhoto[sub.id]}
          className="mt-8"
          aspectClassName="aspect-[16/9] sm:aspect-[2/1]"
        />
        <div className="relative mt-6 overflow-hidden rounded-2xl border border-white/10 bg-corridor-night">
          <Image
            src={subsystemIllustration[sub.id].src}
            alt={subsystemIllustration[sub.id].alt}
            width={800}
            height={320}
            className="h-auto w-full"
            unoptimized
          />
          <p className="data-source border-t border-white/5 px-4 py-2 text-[11px]">
            矢量示意图仅辅助阅读，设备型式、数量与坐标以可研报告与专项设计为准。
          </p>
        </div>
      </Section>

      <Section eyebrow="技术要点" title="核心高亮 · Highlights">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {sub.highlights.map((h) => (
            <div key={h} className="surface flex items-start gap-3 p-5">
              <CheckCircle2 className="mt-0.5 size-5 shrink-0" style={{ color: sub.themeColor }} />
              <p className="text-sm leading-6 text-ink-100">{h}</p>
            </div>
          ))}
        </div>
        <p className="data-source mt-4">资料来源：{sub.source}</p>
      </Section>

      {relatedWGS.length > 0 ? (
        <Section
          eyebrow="对应子工程"
          title={`相关 ${relatedWGS.length} 项 WGS 工程`}
          description="该子系统在 12 子工程编号体系中对应的具体子项。"
        >
          <div className="grid gap-3 sm:grid-cols-2">
            {relatedWGS.map((w) => (
              <div key={w.id} className="surface flex items-start gap-4 p-5">
                <Badge tone="gold">{w.id}</Badge>
                <div className="flex-1">
                  <p className="font-display text-base text-white">{w.name}</p>
                  <p className="mt-1 text-xs text-ink-300">{w.placement}</p>
                </div>
                <span className="font-mono text-sm" style={{ color: sub.themeColor }}>
                  {w.capacity}
                </span>
              </div>
            ))}
          </div>
        </Section>
      ) : null}

      <Section paddingY="tight">
        <div className="flex flex-wrap items-center justify-between gap-4">
          {prev ? (
            <Button asChild variant="ghost" size="md">
              <Link href={`/scheme/${prev.slug}/`}>
                <ArrowLeft className="size-4" />
                {prev.title}
              </Link>
            </Button>
          ) : (
            <span />
          )}
          {next ? (
            <Button asChild variant="outline" size="md">
              <Link href={`/scheme/${next.slug}/`}>
                {next.title}
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          ) : null}
        </div>
      </Section>
    </>
  );
}

export const dynamicParams = false;
