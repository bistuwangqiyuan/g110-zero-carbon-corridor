import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Cloud, Gauge, Leaf, ShieldCheck } from 'lucide-react';
import { Logo } from '@/components/icons/logo';
import { LiveClock } from '@/components/dashboard/live-clock';
import { Panel } from '@/components/dashboard/panel';
import { KpiTile } from '@/components/dashboard/kpi-tile';
import { PowerFlowDiagram } from '@/components/dashboard/power-flow-diagram';
import { NewsTicker } from '@/components/dashboard/news-ticker';
import { CorridorSVG } from '@/components/visuals/corridor-svg';
import { RevenueStack } from '@/components/visuals/revenue-stack';
import { project } from '@/lib/data/project';
import { dashboardKPIs } from '@/lib/data/digital-twin';

export const metadata: Metadata = {
  title: '指挥大屏 · 政府监管视图',
  description:
    'G110 零碳走廊数字孪生指挥大屏，面向政府监管与领导参观：实时装机、发电、并网、减排、收益、协同价值一屏总览。',
};

const TICKER_ITEMS = [
  '国家发改委 · 关于推动交通运输与能源融合发展的指导意见 · 2024-12',
  '河北省 · 张家口"零碳走廊"建设导则 · 2025-03',
  'G110 项目公司 · 特许经营方案 V2 已批复 · 2025-06',
  '可行性研究报告 V2.0 · 通过专家评审 · 2026-04-18',
  '国开行 / 农发行 · 4.27 亿元绿色信贷意向 · 已签 MOU',
  '京津冀绿电直供示范段 · 怀来 + 下花园 · 已纳入省级"十五五"规划',
  '基准情景 · 项目 IRR 9.8% · 资本金 IRR 15.2% · 动态回收 6.1 年',
  '25 年累计减排 CO₂ 710 万吨 · ESG AA 级（E92 / S88 / G90）',
] as const;

export default function CommandDashboardPage() {
  return (
    <div className="dashboard-shell relative isolate min-h-screen overflow-hidden bg-corridor-deep text-white">
      {/* atmospheric backdrop */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-corridor-hero opacity-50" />
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div className="absolute -top-44 left-1/2 h-[680px] w-[1400px] -translate-x-1/2 bg-solar-aurora opacity-40" />
        <div className="absolute -bottom-48 left-1/4 h-[420px] w-[640px] rounded-full bg-wind-cyan/10 blur-3xl" />
        <div className="absolute -bottom-48 right-1/4 h-[420px] w-[640px] rounded-full bg-storage-violet/10 blur-3xl" />
      </div>

      {/* HEADER */}
      <header className="relative z-10 border-b border-white/10 bg-corridor-deep/60 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1920px] items-center gap-6 px-6 py-3 lg:px-10">
          {/* left: logo + chips */}
          <div className="flex min-w-[260px] items-center gap-4">
            <Logo size={44} />
            <div className="hidden flex-col leading-tight md:flex">
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-solar-gold">
                Government Command Display
              </span>
              <span className="text-xs text-ink-300">指挥大屏 · 监管视图</span>
            </div>
          </div>

          {/* center: title */}
          <div className="flex flex-1 flex-col items-center text-center">
            <p className="text-[11px] font-mono uppercase tracking-[0.32em] text-solar-gold/80">
              G110 ZERO-CARBON CORRIDOR · COMMAND DASHBOARD
            </p>
            <h1 className="mt-1 font-display text-2xl font-medium leading-tight tracking-wide text-white md:text-3xl xl:text-4xl">
              <span className="bg-gradient-to-r from-solar-glow via-solar-gold to-solar-amber bg-clip-text text-transparent">
                G110 零碳走廊
              </span>
              <span className="mx-3 text-white/40">·</span>
              <span className="text-white">指挥调度大屏</span>
            </h1>
            <p className="mt-1 text-[11px] font-mono uppercase tracking-[0.22em] text-ink-300">
              60.777 km · 198 MW · 28.4 万吨 CO₂/年 · 特许经营 25 年
            </p>
          </div>

          {/* right: clock + portal */}
          <div className="flex min-w-[260px] items-center justify-end gap-5">
            <div className="hidden flex-col items-end gap-0.5 md:flex">
              <span className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.18em] text-charge-green">
                <span className="size-1.5 animate-pulse-soft rounded-full bg-charge-green" />
                系统在线 · 数据实时
              </span>
              <LiveClock />
            </div>
            <Link
              href="/overview/"
              className="inline-flex items-center gap-1.5 rounded-full border border-solar-gold/40 bg-solar-gold/10 px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.2em] text-solar-gold transition-colors hover:bg-solar-gold/20"
            >
              进入完整门户
              <ArrowRight className="size-3.5" />
            </Link>
          </div>
        </div>
      </header>

      {/* BODY */}
      <div className="relative z-10 mx-auto max-w-[1920px] px-4 py-4 lg:px-6 lg:py-5">
        <div className="grid grid-cols-1 gap-3 xl:grid-cols-12 xl:auto-rows-min">
          {/* LEFT COLUMN — Core KPIs + Capacity */}
          <div className="flex flex-col gap-3 xl:col-span-3">
            <Panel title="项目核心数字" eyebrow="Single Source of Truth" accent="gold">
              <div className="grid grid-cols-2 gap-2 p-3">
                <KpiTile
                  label="总装机"
                  value={198}
                  unit="MW"
                  detail="光伏 80 + 风电 100 + 储能 18"
                  accent="cyan"
                />
                <KpiTile
                  label="动态投资"
                  value={7.11}
                  decimals={2}
                  unit="亿元"
                  detail="3.59 元/瓦"
                  accent="gold"
                />
                <KpiTile
                  label="项目 IRR"
                  value={9.8}
                  decimals={1}
                  unit="%"
                  detail="基准情景 · 行业前 30%"
                  accent="green"
                />
                <KpiTile
                  label="资本金 IRR"
                  value={15.2}
                  decimals={1}
                  unit="%"
                  detail="25% 资本金 · 75% 债务"
                  accent="green"
                />
                <KpiTile
                  label="动态回收"
                  value={6.1}
                  decimals={1}
                  unit="年"
                  detail="资本金回收 4.7 年"
                  accent="violet"
                />
                <KpiTile
                  label="LCOE"
                  value={0.21}
                  decimals={2}
                  unit="元/kWh"
                  detail="国际对标 0.31"
                  accent="cyan"
                />
              </div>
            </Panel>

            <Panel title="装机容量构成" eyebrow="Installed Capacity" accent="cyan">
              <div className="flex flex-col gap-2 p-3">
                <CapacityBar
                  label="路衍式光伏"
                  value={project.capacity.solarMWp}
                  unit="MWp"
                  share={(project.capacity.solarMWp / project.capacity.totalGridConnectedMW) * 100}
                  color="#F5C342"
                />
                <CapacityBar
                  label="双轴混合风电"
                  value={project.capacity.windMW}
                  unit="MW"
                  share={(project.capacity.windMW / project.capacity.totalGridConnectedMW) * 100}
                  color="#4FB3CC"
                />
                <CapacityBar
                  label="构网型储能"
                  value={`${project.capacity.storagePowerMW} / ${project.capacity.storageEnergyMWh}`}
                  unit="MW · MWh"
                  share={(project.capacity.storagePowerMW / project.capacity.totalGridConnectedMW) * 100}
                  color="#8E5BD8"
                />
                <CapacityBar
                  label="充换电"
                  value={project.capacity.chargingPowerMW}
                  unit={`MW · ${project.capacity.chargingStations} 站`}
                  share={(project.capacity.chargingPowerMW / project.capacity.totalGridConnectedMW) * 100}
                  color="#28C172"
                />
                <CapacityBar
                  label="智慧灯杆"
                  value={project.capacity.smartLamps}
                  unit={`套 · ${project.capacity.smartLampSpacingM} m`}
                  share={2}
                  color="#B5BFC8"
                />
              </div>
            </Panel>
          </div>

          {/* CENTER — Corridor + Power flow */}
          <div className="flex flex-col gap-3 xl:col-span-6">
            <Panel
              title="60.777 公里走廊全景 · K0 → K60.777"
              eyebrow="Corridor Topology"
              accent="gold"
            >
              <div className="px-4 pb-3 pt-3">
                <CorridorSVG height={220} />
              </div>
            </Panel>

            <Panel title="实时电力潮流" eyebrow="Live Power Flow" accent="cyan">
              <div className="flex flex-col gap-3 px-4 pb-4 pt-3 lg:flex-row lg:items-stretch">
                <div className="flex-1">
                  <PowerFlowDiagram height={240} />
                </div>
                <div className="grid grid-cols-2 gap-2 lg:w-72 lg:grid-cols-1">
                  <KpiTile
                    label="当前发电出力"
                    value={146.2}
                    decimals={1}
                    unit="MW"
                    detail="负荷率 73.8% · 实时刷新"
                    accent="gold"
                    jitter={0.025}
                    tickMs={2500}
                  />
                  <KpiTile
                    label="电网上网/自用"
                    value="60% / 40%"
                    detail="智能优化 · 5 路径动态"
                    accent="cyan"
                  />
                  <KpiTile
                    label="储能 SOC"
                    value={dashboardKPIs.find((k) => k.kpi === '储能 SOC')?.baseline as number}
                    unit="%"
                    detail="一/二次调频备用"
                    accent="violet"
                    jitter={0.04}
                    tickMs={3000}
                  />
                  <KpiTile
                    label="在线设备数"
                    value={dashboardKPIs.find((k) => k.kpi === '在线设备数')?.baseline as number}
                    unit="台"
                    detail="10,000+ 测点接入"
                    accent="silver"
                    jitter={0.005}
                    tickMs={5000}
                  />
                </div>
              </div>
            </Panel>

            <Panel title="实时调度看板" eyebrow="Real-time KPIs · 8 项" accent="green">
              <div className="grid grid-cols-2 gap-2 p-3 sm:grid-cols-4">
                {dashboardKPIs.slice(0, 8).map((k, i) => (
                  <RealtimeTile key={k.kpi} kpi={k} index={i} />
                ))}
              </div>
            </Panel>
          </div>

          {/* RIGHT — Revenue + Emissions + Status */}
          <div className="flex flex-col gap-3 xl:col-span-3">
            <Panel
              title="5 层收益结构 · 基准 1.77 亿/年"
              eyebrow="Revenue Layers"
              accent="violet"
            >
              <div className="px-2 pb-2 pt-1">
                <RevenueStack height={260} />
              </div>
            </Panel>

            <Panel title="环境社会效益" eyebrow="ESG · Annual" accent="green">
              <div className="grid grid-cols-2 gap-2 p-3">
                <KpiTile
                  label="年发电量"
                  value={4.05}
                  decimals={2}
                  unit="亿 kWh"
                  detail="光伏 1.25 + 风电 2.80"
                  accent="cyan"
                />
                <KpiTile
                  label="年减排 CO₂"
                  value={28.4}
                  decimals={1}
                  unit="万吨"
                  detail="25 年累计 710 万吨"
                  accent="green"
                />
                <KpiTile
                  label="年节约标煤"
                  value={11.2}
                  decimals={1}
                  unit="万吨"
                  accent="cyan"
                />
                <KpiTile
                  label="ESG 评级"
                  value="AA"
                  detail="E92 · S88 · G90"
                  accent="gold"
                />
              </div>
            </Panel>

            <Panel title="项目里程节点" eyebrow="Schedule & Milestones" accent="gold">
              <div className="flex flex-col gap-2 p-3 text-sm">
                <ScheduleRow icon={<Gauge className="size-3.5" />} label="可研版本" value={project.parties.feasibilityVersion} accent="#F5C342" />
                <ScheduleRow icon={<Cloud className="size-3.5" />} label="开工" value={project.schedule.constructionStart} accent="#4FB3CC" />
                <ScheduleRow icon={<ShieldCheck className="size-3.5" />} label="并网投运" value={project.schedule.commercialOperation} accent="#28C172" />
                <ScheduleRow icon={<Leaf className="size-3.5" />} label="特许经营至" value={project.schedule.concessionEnd.replace('-30', '')} accent="#8E5BD8" />
              </div>
            </Panel>
          </div>
        </div>

        {/* TICKER */}
        <div className="mt-3 flex items-center gap-4 rounded-xl border border-white/10 bg-corridor-night/60 px-4 py-2.5 backdrop-blur-sm">
          <span className="inline-flex shrink-0 items-center gap-2 rounded-full bg-solar-gold/15 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.2em] text-solar-gold">
            <span className="size-1.5 animate-pulse-soft rounded-full bg-solar-gold" />
            政策 · 进度 · 关键披露
          </span>
          <NewsTicker items={TICKER_ITEMS} className="flex-1" />
        </div>

        {/* FOOTER STRIP */}
        <div className="mt-3 flex flex-col items-center justify-between gap-2 border-t border-white/5 pt-3 text-[11px] font-mono uppercase tracking-[0.18em] text-ink-400 md:flex-row">
          <span>
            {project.brandShort} · {project.code} · {project.parties.region}
          </span>
          <span className="text-ink-300">
            数据来源：可行性研究报告 {project.parties.feasibilityVersion} · 对外披露口径采用基准情景
          </span>
          <span>© 2026 G110 Zero-Carbon Corridor</span>
        </div>
      </div>
    </div>
  );
}

function CapacityBar({
  label,
  value,
  unit,
  share,
  color,
}: {
  label: string;
  value: number | string;
  unit: string;
  share: number;
  color: string;
}) {
  const width = Math.max(6, Math.min(100, share));
  return (
    <div className="space-y-1">
      <div className="flex items-baseline justify-between text-[11px]">
        <span className="text-ink-200">{label}</span>
        <span className="font-mono tabular-nums text-white">
          <span className="text-base font-display" style={{ color }}>
            {value}
          </span>
          <span className="ml-1 text-[10px] text-ink-400">{unit}</span>
        </span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/5">
        <div
          className="h-full rounded-full transition-all"
          style={{
            width: `${width}%`,
            background: `linear-gradient(90deg, ${color}99, ${color})`,
            boxShadow: `0 0 12px ${color}66`,
          }}
        />
      </div>
    </div>
  );
}

function ScheduleRow({
  icon,
  label,
  value,
  accent,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  accent: string;
}) {
  return (
    <div className="flex items-center justify-between rounded-md border border-white/5 bg-corridor-deep/40 px-3 py-2">
      <span className="inline-flex items-center gap-2 text-xs text-ink-200">
        <span style={{ color: accent }}>{icon}</span>
        {label}
      </span>
      <span className="font-mono text-xs tabular-nums text-white" style={{ textShadow: `0 0 10px ${accent}40` }}>
        {value}
      </span>
    </div>
  );
}

function RealtimeTile({
  kpi,
  index,
}: {
  kpi: { kpi: string; unit: string; baseline: number | string };
  index: number;
}) {
  const accents: Array<'gold' | 'cyan' | 'green' | 'violet' | 'silver'> = [
    'gold',
    'green',
    'cyan',
    'silver',
    'gold',
    'cyan',
    'green',
    'violet',
  ];
  const isNumber = typeof kpi.baseline === 'number';
  return (
    <KpiTile
      label={kpi.kpi}
      value={kpi.baseline as number | string}
      unit={kpi.unit === '—' ? undefined : kpi.unit}
      decimals={isNumber && (kpi.baseline as number) < 100 ? 1 : 0}
      accent={accents[index % accents.length]}
      jitter={isNumber ? 0.01 : undefined}
      tickMs={3500 + (index % 3) * 800}
    />
  );
}
