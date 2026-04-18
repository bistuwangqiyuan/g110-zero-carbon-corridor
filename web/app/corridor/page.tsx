import type { Metadata } from 'next';
import { Section } from '@/components/common/section';
import { Stat } from '@/components/common/stat';
import { Badge } from '@/components/ui/badge';
import { CorridorSVG } from '@/components/visuals/corridor-svg';
import { corridorSegments, enclaveWindFarms } from '@/lib/data/resources';
import { project } from '@/lib/data/project';
import { corridorBanner } from '@/lib/data/site-media';
import { StockPhotoBanner } from '@/components/common/stock-photo-banner';

export const metadata: Metadata = {
  title: '走廊地图 · 60.777 km · 6 段微地形',
  description:
    '走廊地图：K0—K60.777，6 段微地形分段、桥隧比例、生态敏感性、风光资源等级、子工程分布与 10 块飞地风电场。',
};

const ratingColor = (n: number) =>
  n >= 4 ? 'text-charge-green' : n >= 3 ? 'text-solar-gold' : 'text-ink-300';

export default function CorridorPage() {
  return (
    <>
      <Section
        eyebrow="走廊地图 · K0 → K60.777"
        title="6 段微地形 · 7 类节点"
        description="按地形地貌、桥隧比例、生态敏感性，将 60.777 公里走廊划分为 6 段。点击下方分段表查看详细数据。"
        paddingY="tight"
      >
        <StockPhotoBanner photo={corridorBanner} className="mb-8" />
        <div className="surface-raised p-5 sm:p-7">
          <CorridorSVG height={300} />
        </div>
      </Section>

      <Section
        eyebrow="6 段分段表"
        title="分段地形 · 桥隧比例 · 资源等级"
        description="资源等级评分采用 1-5 制，4-5 为优势资源段；桥隧比例越高，路衍光伏越受限制，但飞地风/光潜力反而更大。"
      >
        <div className="overflow-x-auto rounded-2xl border border-white/10">
          <table className="min-w-[860px] w-full text-sm">
            <thead className="bg-white/5 text-xs uppercase tracking-[0.15em] text-ink-300">
              <tr>
                <th className="p-3 text-left">分段</th>
                <th className="p-3 text-left">桩号</th>
                <th className="p-3 text-right">长度</th>
                <th className="p-3 text-left">主要地形</th>
                <th className="p-3 text-right">桥/隧</th>
                <th className="p-3 text-left">生态敏感</th>
                <th className="p-3 text-center">风资源</th>
                <th className="p-3 text-center">光资源</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 font-mono text-xs">
              {corridorSegments.map((s) => (
                <tr key={s.id} className="hover:bg-white/[0.02]">
                  <td className="p-3 font-display text-base text-white">{s.id}</td>
                  <td className="p-3 text-ink-100">{s.pile}</td>
                  <td className="p-3 text-right text-white">{s.lengthKm.toFixed(2)} km</td>
                  <td className="p-3 text-ink-200">{s.terrain}</td>
                  <td className="p-3 text-right text-ink-300">
                    {s.bridgeRatio}% / {s.tunnelRatio}%
                  </td>
                  <td className="p-3 text-ink-200">{s.eco}</td>
                  <td className={`p-3 text-center text-base font-semibold ${ratingColor(s.windRating)}`}>{'●'.repeat(s.windRating)}</td>
                  <td className={`p-3 text-center text-base font-semibold ${ratingColor(s.solarRating)}`}>{'●'.repeat(s.solarRating)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="data-source mt-3">资料来源：可研 §2.3 / 6 段微地形分段表</p>
      </Section>

      <Section
        eyebrow="10 块飞地风电场 · WF-01 → WF-10"
        title="飞地风电分布与年发电小时"
        description="飞地避开基本农田、自然保护区、永久基本草原，布置在距 G110 用地外侧 50—500 m 的小型场地，便于运输与并网。"
      >
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {enclaveWindFarms.map((wf) => (
            <div
              key={wf.id}
              className="surface flex flex-col gap-2 p-4 transition-colors hover:border-wind-cyan/40"
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-base text-white">{wf.id}</span>
                <Badge tone={wf.turbineType === 'vertical' ? 'cyan' : 'gold'}>
                  {wf.turbineType === 'vertical' ? '垂直轴' : '水平轴'}
                </Badge>
              </div>
              <div className="font-mono text-2xl text-wind-cyan">{wf.capacityMW} MW</div>
              <div className="text-xs text-ink-300">
                所属 {wf.segment} · {wf.annualHours.toLocaleString()} h/年
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="走廊节点 · 7 类"
        title="升压站 / 充电站 / 灯杆 / 测风塔 / 辐照站 / 飞地"
        description="走廊上的所有节点严格按桩号编号，便于运维和数字孪生定位。"
      >
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <NodeCard color="violet" title="110 kV 升压站" count="2 座" detail="1# K3 服务区北 / 2# K48 治超站南" />
          <NodeCard color="green" title="充换电站" count="5 座" detail="服务区主站 K28 + 收费站 + 3 管理所" />
          <NodeCard color="silver" title="智慧灯杆" count="200 杆" detail="路基段每 170 m 一杆 · 桥隧不设" />
          <NodeCard color="cyan" title="测风塔" count="5 座" detail="MT-01—05 · 120 m 实测 ≥ 3 年" />
          <NodeCard color="gold" title="辐照站" count="3 座" detail="RAD-01/02/03" />
          <NodeCard color="silver" title="飞地场地" count="10 块" detail={`${project.capacity.enclaveAreaMu.toLocaleString()} 亩`} />
          <NodeCard color="cyan" title="服务区" count="1+ 座" detail="K28 主服务区（充电主站）" />
        </div>
        <p className="data-source mt-4">编号规则参见可研 §0.4.5（节点编号体系）。</p>
      </Section>

      <Section
        eyebrow="走廊关键统计"
        title="路基占比 55.8% · 桥隧 44.2% · 隧道占比 25.1%"
      >
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <Stat label="走廊长度" value={project.corridor.totalLengthKm} unit="km" accent="gold" />
          <Stat
            label="路基段"
            value={project.corridor.subgradeKm}
            unit="km"
            accent="silver"
            detail={`${((project.corridor.subgradeKm / project.corridor.totalLengthKm) * 100).toFixed(1)}%`}
          />
          <Stat
            label="桥梁段"
            value={project.corridor.bridgeKm}
            unit="km"
            accent="silver"
            detail={`${project.corridor.bridgeCount} 座`}
          />
          <Stat
            label="隧道段"
            value={project.corridor.tunnelKm}
            unit="km"
            accent="violet"
            detail={`${project.corridor.tunnelCount} 座 · 最长 ${project.corridor.longestTunnelKm} km`}
          />
        </div>
      </Section>
    </>
  );
}

function NodeCard({
  color,
  title,
  count,
  detail,
}: {
  color: 'gold' | 'cyan' | 'violet' | 'green' | 'silver';
  title: string;
  count: string;
  detail: string;
}) {
  const colorMap: Record<string, string> = {
    gold: 'text-solar-gold',
    cyan: 'text-wind-cyan',
    violet: 'text-storage-violet',
    green: 'text-charge-green',
    silver: 'text-grid-silver',
  };
  return (
    <div className="surface flex flex-col gap-2 p-5">
      <div className="flex items-baseline justify-between">
        <h4 className="font-display text-base text-white">{title}</h4>
        <span className={`font-mono text-lg ${colorMap[color]}`}>{count}</span>
      </div>
      <p className="text-sm text-ink-300">{detail}</p>
    </div>
  );
}
