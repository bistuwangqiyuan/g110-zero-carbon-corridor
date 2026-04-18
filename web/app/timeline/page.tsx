import type { Metadata } from 'next';
import { Section } from '@/components/common/section';
import { Stat } from '@/components/common/stat';
import { MilestoneTimeline } from '@/components/visuals/milestone-timeline';
import { milestones } from '@/lib/data/milestones';
import { project } from '@/lib/data/project';

export const metadata: Metadata = {
  title: '项目里程碑 · 13 节点 · 25 年特许期',
  description:
    '从 2025 年可研评审到 2053 年特许经营期满的 13 个关键节点，覆盖前期、建设、并网、运营、收尾 5 个阶段。',
};

export default function TimelinePage() {
  return (
    <>
      <Section
        eyebrow="项目里程碑 · 13 节点"
        title="2025 → 2053 · 横跨 28 年"
        description="从可行性研究到特许经营期满，全周期 13 个关键节点严格对应监管/银行/G110 协同所需的关键交付物。"
        paddingY="tight"
      >
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <Stat label="可研评审" value="2025" unit="Q4" accent="silver" />
          <Stat label="主体开工" value="2026" unit="Q3" accent="gold" />
          <Stat label="全场并网" value="2028" unit="-09" accent="cyan" />
          <Stat label="商业运营" value="2028" unit="-10-01" accent="green" />
          <Stat label="特许经营期" value="25" unit="年" accent="violet" detail={`至 ${project.schedule.concessionEnd}`} />
          <Stat label="总工期" value={project.schedule.totalDurationMonths} unit="月" accent="silver" detail="开工至并网" />
          <Stat label="里程碑数" value={milestones.length} unit="项" accent="gold" />
          <Stat label="阶段数" value="5" unit="阶段" accent="cyan" detail="前期 / 建设 / 并网 / 运营 / 收尾" />
        </div>
      </Section>

      <Section
        eyebrow="13 节点 timeline"
        title="逐项时间表与交付物"
        description="每一个节点对应明确的交付物，作为投资协议、监管批复、保险与并网调度的共同基线。"
      >
        <MilestoneTimeline />
      </Section>

      <Section
        eyebrow="协议同步与边界"
        title="电站特许期与 G110 完全对齐"
        description="电站项目公司的 25 年特许经营期与 G110 主体工程同步：均在 2028-10-01 商业运营，2053-09-30 同步到期。如二期续约谈判成功，可能延至 2068。"
      >
        <div className="grid gap-3 lg:grid-cols-2">
          <Stat
            label="电站特许期"
            value="2028-10-01"
            unit=" → 2053-09-30"
            accent="gold"
            detail="25 年 · 与 G110 同步"
          />
          <Stat
            label="G110 特许期"
            value="2028-10-01"
            unit=" → 2053-09-30"
            accent="cyan"
            detail="参见 G110 特许经营方案 V2.0"
          />
        </div>
      </Section>
    </>
  );
}
