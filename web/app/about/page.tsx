import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Section } from '@/components/common/section';
import { Stat } from '@/components/common/stat';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CountUp } from '@/components/common/count-up';
import { CorridorSVG } from '@/components/visuals/corridor-svg';
import { PositioningGrid } from '@/components/sections/positioning-grid';
import { project } from '@/lib/data/project';
import { aboutBanner } from '@/lib/data/site-media';
import { StockPhotoBanner } from '@/components/common/stock-photo-banner';

export const metadata: Metadata = {
  title: '项目概况 · 战略定位与核心数字',
  description:
    'G110 零碳走廊项目概况：60.777 公里走廊、198 MW 总装机、7.11 亿元投资、2028-09 并网、25 年特许期；五维战略定位、政策依据、走廊全景与边界划分。',
};

export default function AboutPage() {
  return (
    <>
      <Section
        eyebrow="项目身份 · Project Identity"
        title={project.fullName}
        description={`${project.taglineCN} · ${project.subtitleCN} · 业主：${project.parties.owner}；合作方：${project.parties.partner}；区位：${project.parties.region}。可行性研究报告：${project.parties.feasibilityVersion}。`}
        paddingY="tight"
      >
        <StockPhotoBanner photo={aboutBanner} className="mb-8" aspectClassName="aspect-[16/9] sm:aspect-[21/9]" />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <Stat label="项目代号" value={project.code} accent="silver" detail="ZJK·HL·G110·RPV" />
          <Stat
            label="走廊长度"
            value={<CountUp end={project.corridor.totalLengthKm} decimals={3} />}
            unit="km"
            detail={`东经 ${project.corridor.longitudeRange.split('—').join(' / ')}`}
            accent="gold"
          />
          <Stat
            label="海拔范围"
            value={`${project.corridor.elevationRangeM[0]}-${project.corridor.elevationRangeM[1]}`}
            unit="m"
            detail="盆地→中山复合地形"
            accent="cyan"
          />
          <Stat
            label="特许经营"
            value="25"
            unit="年"
            detail={`${project.schedule.commercialOperation} → ${project.schedule.concessionEnd}`}
            accent="violet"
          />
        </div>
      </Section>

      <Section
        eyebrow="战略定位 · 五维"
        title="五个层级的战略使命"
        description="本项目同时承担国家级、京津冀、张家口、公路级、行业级 5 个层级的战略使命，每一层都对应明确的政策依据与可量化的社会价值。"
      >
        <PositioningGrid />
      </Section>

      <Section
        eyebrow="政策依据 · Policy Alignment"
        title="8 份核心政策文件"
        description="项目立项与边界严格对照国家、地方、部委 8 份政策文件。其中标黄者为直接对应本项目的关键文件。"
      >
        <div className="grid gap-3 md:grid-cols-2">
          {project.policyAlignment.map((p) => (
            <div
              key={p.title}
              className="surface flex items-start justify-between gap-4 p-5 transition-colors hover:border-solar-gold/30"
            >
              <div>
                <p className="font-display text-base text-white">{p.title}</p>
                <p className="mt-1 text-xs text-ink-300">{p.authority}</p>
              </div>
              <Badge tone={p.highlight ? 'gold' : 'muted'}>{p.date}</Badge>
            </div>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="区位 · Location"
        title="北京 110 km · 张家口 90 km · 京津冀核心腹地"
        description="走廊穿越河北省张家口市怀来县（K0—K42.6）与下花园区（K42.6—K60.777），北接首都都市圈、南连张家口可再生能源示范区。"
      >
        <div className="grid gap-6 lg:grid-cols-3">
          <Stat
            label="距北京"
            value={<CountUp end={project.corridor.distanceToBeijingKm} />}
            unit="km"
            detail="融入首都都市圈一小时核心圈"
            accent="cyan"
          />
          <Stat
            label="距张家口"
            value={<CountUp end={project.corridor.distanceToZhangjiakouKm} />}
            unit="km"
            detail="嵌入国家可再生能源示范区"
            accent="cyan"
          />
          <Stat
            label="设计时速"
            value={project.corridor.designSpeedKmh}
            unit="km/h"
            detail="双向四车道一级公路"
            accent="silver"
          />
          <Stat
            label="桥梁"
            value={project.corridor.bridgeCount}
            unit="座"
            detail={`累计 ${project.corridor.bridgeKm} km`}
            accent="silver"
          />
          <Stat
            label="隧道"
            value={project.corridor.tunnelCount}
            unit="座"
            detail={`累计 ${project.corridor.tunnelKm} km · 最长 ${project.corridor.longestTunnelKm} km`}
            accent="violet"
          />
          <Stat
            label="桥隧合计"
            value={<CountUp end={project.corridor.bridgeTunnelKm} decimals={2} />}
            unit="km"
            detail={`占走廊 ${((project.corridor.bridgeTunnelKm / project.corridor.totalLengthKm) * 100).toFixed(1)}%`}
            accent="silver"
          />
        </div>
      </Section>

      <Section
        eyebrow="走廊全景 · K0 → K60.777"
        title="6 段微地形 · 7 类节点 · 沿线分布"
        description="按地形地貌、桥隧比例、生态敏感性，全长 60.777 公里走廊划分为 6 段；其上分布 5 测风塔、3 辐照站、2 升压站、5 充换电站、200 智慧灯杆与 12 子工程。"
      >
        <div className="surface-raised p-5 sm:p-7">
          <CorridorSVG height={300} />
        </div>
      </Section>

      <Section
        eyebrow="装机一览 · Capacity"
        title="198 MW 总并网装机 · 风光储充灯网七位一体"
        description={`光伏 ${project.capacity.solarMWp} MWp + 风电 ${project.capacity.windMW} MW + 储能 ${project.capacity.storagePowerMW} MW/${project.capacity.storageEnergyMWh} MWh + 充换电 ${project.capacity.chargingPowerMW} MW + 智慧灯杆 ${project.capacity.smartLamps} 套 + 110 kV 升压 × ${project.capacity.substations110kvCount}。`}
      >
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <Stat label="光伏装机" value={project.capacity.solarMWp} unit="MWp" accent="gold" detail="N 型 TOPCon 双玻双面" />
          <Stat
            label="风电装机"
            value={project.capacity.windMW}
            unit="MW"
            accent="cyan"
            detail={`垂直轴 ${project.capacity.windVerticalMW} + 水平轴 ${project.capacity.windHorizontalMW}`}
          />
          <Stat
            label="储能"
            value={`${project.capacity.storagePowerMW}/${project.capacity.storageEnergyMWh}`}
            unit="MW/MWh"
            accent="violet"
            detail="构网型 LFP · 2h"
          />
          <Stat label="充换电" value={project.capacity.chargingPowerMW} unit="MW" accent="green" detail={`${project.capacity.chargingStations} 站`} />
          <Stat
            label="智慧灯杆"
            value={project.capacity.smartLamps}
            unit="杆"
            accent="silver"
            detail={`间距 ${project.capacity.smartLampSpacingM} m · 仅路基段`}
          />
          <Stat
            label="110 kV 升压站"
            value={project.capacity.substations110kvCount}
            unit="座"
            accent="silver"
            detail="K3 + K48"
          />
          <Stat
            label="飞地场地"
            value={project.capacity.enclaveSitesCount}
            unit="块"
            accent="silver"
            detail={`${project.capacity.enclaveAreaMu.toLocaleString()} 亩`}
          />
          <Stat
            label="路衍屋顶"
            value={(project.capacity.rooftopAreaSqm / 1000).toFixed(0)}
            unit="千 m²"
            accent="gold"
            detail="服务区+收费站+管理所"
          />
        </div>
      </Section>

      <Section paddingY="tight">
        <div className="surface-raised p-8">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div className="max-w-xl">
              <p className="eyebrow">下一步</p>
              <h3 className="mt-2 font-display text-2xl text-white">深入了解 12 子工程与 6 大子系统</h3>
              <p className="mt-2 text-sm text-ink-300">
                每一个子系统都依附 G110 公路本体或路衍设施，构成"路衍式"系统。
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/scheme/">
                <Button variant="primary" size="md">
                  工程方案 · 6 大子系统
                  <ArrowRight className="size-4" />
                </Button>
              </Link>
              <Link href="/timeline/">
                <Button variant="outline" size="md">
                  项目里程碑 →
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
