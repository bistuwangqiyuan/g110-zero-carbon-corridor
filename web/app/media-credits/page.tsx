import type { Metadata } from 'next';
import Link from 'next/link';
import { Section } from '@/components/common/section';
import {
  aboutBanner,
  corridorBanner,
  economicsBanner,
  esgBanner,
  gridBanner,
  heroAtmosphere,
  homeMosaicPhotos,
  resourcesBanner,
  subsystemHeroPhoto,
} from '@/lib/data/site-media';

export const metadata: Metadata = {
  title: '摄影与示意图清单',
  description:
    '本站氛围摄影来自 Lorem Picsum 固定 ID；矢量示意图为本站自绘。均非 G110 走廊现场实景，不构成工程承诺。',
};

const photoRows = [
  { ...heroAtmosphere, use: '首页 Hero 背景' },
  ...homeMosaicPhotos.map((p, i) => ({ ...p, use: `首页语境拼贴 ${i + 1}/4` })),
  { ...aboutBanner, use: '项目概况横幅' },
  { ...corridorBanner, use: '走廊地图横幅' },
  { ...resourcesBanner, use: '资源评估横幅' },
  { ...gridBanner, use: '接入与消纳横幅' },
  { ...economicsBanner, use: '投资与财务横幅' },
  { ...esgBanner, use: '环境与社会（ESG）横幅' },
  ...Object.entries(subsystemHeroPhoto).map(([key, p]) => ({
    ...p,
    use: `子系统页「${key}」横幅`,
  })),
];

export default function MediaCreditsPage() {
  return (
    <>
      <Section
        eyebrow="Media credits"
        title="摄影与示意图清单"
        description="本站 JPG 为 Lorem Picsum（picsum.photos）固定图片 ID，仅作版式与氛围示意，不代表张家口怀来 G110 走廊现场。SVG 为本站自绘抽象示意，不可替代可研附图与专项设计。"
        paddingY="tight"
      >
        <p className="mb-8 text-sm leading-7 text-ink-200">
          完整说明亦见仓库内{' '}
          <code className="rounded bg-white/5 px-1.5 py-0.5 font-mono text-xs text-ink-100">
            web/public/images/ATTRIBUTION.md
          </code>
          。若贵司法务要求替换为自有航拍或签约摄影，可直接替换{' '}
          <code className="rounded bg-white/5 px-1.5 py-0.5 font-mono text-xs">public/images/*.jpg</code>
          并保持 <Link href="/" className="text-solar-gold hover:underline">首页</Link> 与{' '}
          <Link href="/media-credits/" className="text-solar-gold hover:underline">本页</Link> 元数据一致。
        </p>

        <div className="overflow-x-auto rounded-2xl border border-white/10">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="bg-white/5 text-xs uppercase tracking-[0.12em] text-ink-300">
              <tr>
                <th className="p-3">文件</th>
                <th className="p-3">Picsum ID</th>
                <th className="p-3">尺寸</th>
                <th className="p-3">用途</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 font-mono text-xs text-ink-200">
              {photoRows.map((row, idx) => (
                <tr key={`${row.src}-${idx}`}>
                  <td className="p-3 text-white">{row.src.replace('/images/', '')}</td>
                  <td className="p-3">
                    <a
                      className="text-solar-gold hover:underline"
                      href={`https://picsum.photos/id/${row.picsumId}/${row.width}/${row.height}`}
                      rel="noreferrer"
                      target="_blank"
                    >
                      #{row.picsumId}
                    </a>
                  </td>
                  <td className="p-3">
                    {row.width}×{row.height}
                  </td>
                  <td className="p-3 font-sans text-ink-100">{row.use}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2 className="mt-12 font-display text-xl text-white">矢量示意图（SVG）</h2>
        <ul className="mt-4 list-inside list-disc space-y-2 text-sm text-ink-200">
          <li>
            <code className="font-mono text-xs text-ink-100">illus-solar.svg</code> — 路域光伏阵列示意
          </li>
          <li>
            <code className="font-mono text-xs text-ink-100">illus-wind.svg</code> — 飞地风场示意
          </li>
          <li>
            <code className="font-mono text-xs text-ink-100">illus-storage.svg</code> — 储能系统示意
          </li>
          <li>
            <code className="font-mono text-xs text-ink-100">illus-charging.svg</code> — 充换电设施示意
          </li>
          <li>
            <code className="font-mono text-xs text-ink-100">illus-lighting.svg</code> — 智慧灯杆示意
          </li>
          <li>
            <code className="font-mono text-xs text-ink-100">illus-grid.svg</code> — 升压并网示意
          </li>
        </ul>
      </Section>
    </>
  );
}
