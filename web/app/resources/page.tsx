import type { Metadata } from 'next';
import { Section } from '@/components/common/section';
import { Stat } from '@/components/common/stat';
import { Badge } from '@/components/ui/badge';
import { ResourceRadar } from '@/components/visuals/resource-radar';
import {
  windMasts,
  windWeightedAverage,
  solarStations,
  solarWeightedAverage,
  solarHoursByScene,
  usableLand,
  naturalHazards,
} from '@/lib/data/resources';
import { resourcesBanner } from '@/lib/data/site-media';
import { StockPhotoBanner } from '@/components/common/stock-photo-banner';

export const metadata: Metadata = {
  title: '资源评估 · 5 测风塔 + 3 辐照站 · ≥ 3 年实测',
  description:
    '5 座测风塔（120 m 高度）+ 3 座辐照站连续 3 年实测：加权年风速 7.0 m/s（一类区），加权年辐照 1,582 kWh/m²，可用面积 7,300 亩。',
};

export default function ResourcesPage() {
  return (
    <>
      <Section
        eyebrow="资源评估 · 风光双优"
        title="加权风速 7.0 m/s · 加权辐照 1,582 kWh/m²"
        description="5 座测风塔（K3/K15/K25/K42/K52，120 m 高度）+ 3 座辐照站（K0/K28/K58）连续实测 ≥ 3 年。资源测算严格遵循 GB/T 18710-2002（风）与 GB/T 31156-2014（光）。"
        paddingY="tight"
      >
        <StockPhotoBanner photo={resourcesBanner} className="mb-8" />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <Stat
            label="加权年风速 @ 120 m"
            value={windWeightedAverage.annualWindSpeed}
            unit="m/s"
            accent="cyan"
            detail={windWeightedAverage.resourceClass}
          />
          <Stat
            label="加权风功率密度"
            value={windWeightedAverage.powerDensityWm2}
            unit="W/m²"
            accent="cyan"
            detail="一类风资源 ≥ 300 W/m²"
          />
          <Stat
            label="加权年风电小时"
            value={windWeightedAverage.annualHours.toLocaleString()}
            unit="h"
            accent="cyan"
            detail="P50 估算"
          />
          <Stat
            label="加权年辐照 GHI"
            value={solarWeightedAverage.annualGHI.toLocaleString()}
            unit="kWh/m²·a"
            accent="gold"
            detail={solarWeightedAverage.resourceClass}
          />
        </div>
      </Section>

      <Section
        eyebrow="风光资源雷达 · 6 段对比"
        title="资源等级在走廊上的空间分布"
        description="资源等级评分采用 1-5 制；S3（K22-K33 主山岭）风资源最优，S1/S5/S6 光资源最优。"
      >
        <div className="surface-raised p-5 sm:p-7">
          <ResourceRadar />
        </div>
      </Section>

      <Section
        eyebrow="5 测风塔 · 实测数据"
        title="MT-01 → MT-05"
        description="测风塔布置覆盖走廊 6 段微地形，海拔 720—1,150 m；主导风向均为西北风，湍流强度 0.12—0.15（满足 IEC IIIA/IIIB+T 等级）。"
      >
        <div className="overflow-x-auto rounded-2xl border border-white/10">
          <table className="min-w-[820px] w-full text-sm">
            <thead className="bg-white/5 text-xs uppercase tracking-[0.15em] text-ink-300">
              <tr>
                <th className="p-3 text-left">编号</th>
                <th className="p-3 text-left">位置</th>
                <th className="p-3 text-right">海拔</th>
                <th className="p-3 text-right">年风速</th>
                <th className="p-3 text-right">功率密度</th>
                <th className="p-3 text-right">年风时</th>
                <th className="p-3 text-right">湍流</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 font-mono text-xs">
              {windMasts.map((m) => (
                <tr key={m.id} className="hover:bg-white/[0.02]">
                  <td className="p-3 text-wind-cyan">{m.id}</td>
                  <td className="p-3 text-ink-100">{m.location}</td>
                  <td className="p-3 text-right text-white">{m.elevationM} m</td>
                  <td className="p-3 text-right text-white">{m.annualWindSpeed} m/s</td>
                  <td className="p-3 text-right text-white">{m.powerDensityWm2} W/m²</td>
                  <td className="p-3 text-right text-white">{m.annualHours.toLocaleString()} h</td>
                  <td className="p-3 text-right text-ink-300">{m.turbulence}</td>
                </tr>
              ))}
            </tbody>
            <tfoot className="bg-white/[0.03] font-mono text-xs">
              <tr>
                <td className="p-3 text-solar-gold">加权平均</td>
                <td className="p-3 text-ink-300">5 站 NWP 加权</td>
                <td className="p-3" />
                <td className="p-3 text-right text-solar-gold">{windWeightedAverage.annualWindSpeed} m/s</td>
                <td className="p-3 text-right text-solar-gold">{windWeightedAverage.powerDensityWm2} W/m²</td>
                <td className="p-3 text-right text-solar-gold">{windWeightedAverage.annualHours.toLocaleString()} h</td>
                <td className="p-3" />
              </tr>
            </tfoot>
          </table>
        </div>
      </Section>

      <Section
        eyebrow="3 辐照站 · 实测数据"
        title="RAD-01 → RAD-03 · 直辐占比 63%"
      >
        <div className="overflow-x-auto rounded-2xl border border-white/10">
          <table className="min-w-[760px] w-full text-sm">
            <thead className="bg-white/5 text-xs uppercase tracking-[0.15em] text-ink-300">
              <tr>
                <th className="p-3 text-left">编号</th>
                <th className="p-3 text-left">位置</th>
                <th className="p-3 text-right">总辐照 GHI</th>
                <th className="p-3 text-right">直辐 DNI</th>
                <th className="p-3 text-right">散辐 DHI</th>
                <th className="p-3 text-right">直/总</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 font-mono text-xs">
              {solarStations.map((s) => (
                <tr key={s.id} className="hover:bg-white/[0.02]">
                  <td className="p-3 text-solar-gold">{s.id}</td>
                  <td className="p-3 text-ink-100">{s.location}</td>
                  <td className="p-3 text-right text-white">{s.annualGHI.toLocaleString()}</td>
                  <td className="p-3 text-right text-white">{s.direct.toLocaleString()}</td>
                  <td className="p-3 text-right text-white">{s.diffuse.toLocaleString()}</td>
                  <td className="p-3 text-right text-ink-300">{(s.ratio * 100).toFixed(0)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section
        eyebrow="光伏发电小时 · 按场景"
        title="加权综合 1,560 h/年"
        description="不同安装场景的实际可利用小时差异大；车棚 BIPV 因 ≤ 5° 防眩倾角衰减最多。综合 1,560 h 是经过性能比 PR 与发电时序仿真的 P50 数据。"
      >
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {solarHoursByScene.map((s) => (
            <div key={s.scene} className="surface flex flex-col gap-2 p-4">
              <div className="flex items-baseline justify-between">
                <h4 className="font-display text-sm text-white">{s.scene}</h4>
                <Badge tone="muted">PR {s.pr}%</Badge>
              </div>
              <div className="font-mono text-2xl text-solar-gold">{s.hours.toLocaleString()}</div>
              <p className="text-xs text-ink-300">倾角 {s.tilt}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="土地资源 · 净可用面积"
        title={`合计 ${usableLand.totalSqkm} km² · ${usableLand.totalMu.toLocaleString()} 亩`}
        description="土地评估 100% 避让基本农田、自然保护区、永久基本草原；飞地用地与 G110 公路用地协调办理。"
      >
        <div className="grid gap-3 lg:grid-cols-2">
          {usableLand.breakdown.map((b) => (
            <div key={b.type} className="surface flex flex-col gap-1 p-5">
              <h4 className="font-display text-base text-white">{b.type}</h4>
              <p className="font-mono text-sm text-wind-cyan">{b.area}</p>
              <p className="text-xs text-ink-300">用途：{b.usage}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="灾害风险评估"
        title="7 类自然灾害与缓释措施"
        description="走廊气候特征：年最低气温 -20°C，雷暴日 35 d/a，地震设防 0.20 g（8 度）。所有设备按对应等级抗灾设计。"
      >
        <div className="overflow-x-auto rounded-2xl border border-white/10">
          <table className="min-w-[760px] w-full text-sm">
            <thead className="bg-white/5 text-xs uppercase tracking-[0.15em] text-ink-300">
              <tr>
                <th className="p-3 text-left">灾害</th>
                <th className="p-3 text-left">概率</th>
                <th className="p-3 text-left">影响</th>
                <th className="p-3 text-left">缓释措施</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {naturalHazards.map((h) => (
                <tr key={h.hazard} className="hover:bg-white/[0.02]">
                  <td className="p-3 font-display text-white">{h.hazard}</td>
                  <td className="p-3 text-ink-200">{h.probability}</td>
                  <td className="p-3 text-ink-200">{h.impact}</td>
                  <td className="p-3 text-ink-100">{h.mitigation}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>
    </>
  );
}
