import type { Metadata } from 'next';
import { Section } from '@/components/common/section';
import { Stat } from '@/components/common/stat';
import { Badge } from '@/components/ui/badge';
import { RiskHeatmap } from '@/components/visuals/risk-heatmap';
import { risks, emergencyPlans, insurancePlan, type RiskLevel } from '@/lib/data/risks';

export const metadata: Metadata = {
  title: '风险管控 · 24 项风险矩阵 · 13 项应急预案',
  description:
    '24 项识别风险（缓释前红 4/黄 13/绿 7，缓释后红 0/黄 0/绿 24）+ 13 项应急预案 + 8 项保险。',
};

const levelTone: Record<RiskLevel, 'red' | 'amber' | 'green'> = {
  red: 'red',
  amber: 'amber',
  green: 'green',
};

const beforeStats = {
  red: risks.filter((r) => r.levelBefore === 'red').length,
  amber: risks.filter((r) => r.levelBefore === 'amber').length,
  green: risks.filter((r) => r.levelBefore === 'green').length,
};
const afterStats = {
  red: risks.filter((r) => r.levelAfter === 'red').length,
  amber: risks.filter((r) => r.levelAfter === 'amber').length,
  green: risks.filter((r) => r.levelAfter === 'green').length,
};

export default function RiskPage() {
  return (
    <>
      <Section
        eyebrow="风险管控 · Risk Management"
        title="24 项识别风险 · 全部缓释至绿色"
        description="按 8 大类（政策 / 资源 / 协同 / 工程 / 消纳 / 财务 / 运营 / 环境社会）识别 24 项风险，建立缓释措施 → 持续追踪 → 反向校核三步闭环。"
        paddingY="tight"
      >
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <Stat label="缓释前 · 高风险" value={beforeStats.red} unit="项" accent="silver" detail="红色" />
          <Stat label="缓释前 · 中风险" value={beforeStats.amber} unit="项" accent="silver" detail="黄色" />
          <Stat label="缓释后 · 高风险" value={afterStats.red} unit="项" accent="green" detail="100% 缓释" />
          <Stat label="应急预案" value={emergencyPlans.length} unit="项" accent="violet" detail="覆盖全场景" />
        </div>
      </Section>

      <Section
        eyebrow="风险矩阵 · 5 × 5 热图"
        title="缓释前/缓释后对比"
        description="切换上方按钮可对比缓释前后的风险位置变化；高风险（≥ 12）→ 中风险（6-11）→ 低风险（< 6）。"
      >
        <div className="surface-raised p-5 sm:p-7">
          <RiskHeatmap />
        </div>
      </Section>

      <Section
        eyebrow="24 项风险详表"
        title="按类别分组 · 缓释措施可追溯"
      >
        <div className="overflow-x-auto rounded-2xl border border-white/10">
          <table className="w-full text-sm">
            <thead className="bg-white/5 text-xs uppercase tracking-[0.15em] text-ink-300">
              <tr>
                <th className="p-3 text-left">编号</th>
                <th className="p-3 text-left">类别</th>
                <th className="p-3 text-left">风险</th>
                <th className="p-3 text-center">缓释前</th>
                <th className="p-3 text-center">缓释后</th>
                <th className="p-3 text-left">主要缓释措施</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {risks.map((r) => (
                <tr key={r.id} className="hover:bg-white/[0.02]">
                  <td className="p-3 font-mono text-xs text-solar-gold">{r.id}</td>
                  <td className="p-3 text-xs text-ink-200">{r.category}</td>
                  <td className="p-3">
                    <p className="font-display text-sm text-white">{r.title}</p>
                    <p className="mt-0.5 text-xs text-ink-300">{r.description}</p>
                  </td>
                  <td className="p-3 text-center">
                    <Badge tone={levelTone[r.levelBefore]}>
                      {r.probabilityBefore}×{r.impactBefore}
                    </Badge>
                  </td>
                  <td className="p-3 text-center">
                    <Badge tone={levelTone[r.levelAfter]}>
                      {r.probabilityAfter}×{r.impactAfter}
                    </Badge>
                  </td>
                  <td className="p-3 text-xs text-ink-200">
                    <ul className="list-disc space-y-0.5 pl-4">
                      {r.mitigation.slice(0, 3).map((m) => (
                        <li key={m}>{m}</li>
                      ))}
                    </ul>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="data-source mt-3">资料来源：可研第 11 章 · 24 项风险识别与缓释</p>
      </Section>

      <Section
        eyebrow="13 项应急预案 · §11.11"
        title="覆盖全场景 · 全员演练 ≥ 4 次/年"
      >
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {emergencyPlans.map((p, i) => (
            <div key={p} className="surface flex items-center gap-3 p-4">
              <span className="font-mono text-xs text-storage-violet">EP-{(i + 1).toString().padStart(2, '0')}</span>
              <p className="text-sm text-ink-100">{p}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="保险方案 · 8 险种"
        title="全周期 · 全险种 · 全覆盖"
      >
        <div className="overflow-x-auto rounded-2xl border border-white/10">
          <table className="w-full text-sm">
            <thead className="bg-white/5 text-xs uppercase tracking-[0.15em] text-ink-300">
              <tr>
                <th className="p-3 text-left">险种</th>
                <th className="p-3 text-left">保障范围</th>
                <th className="p-3 text-left">保额</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {insurancePlan.map((p) => (
                <tr key={p.policy} className="hover:bg-white/[0.02]">
                  <td className="p-3 font-display text-sm text-white">{p.policy}</td>
                  <td className="p-3 text-sm text-ink-200">{p.coverage}</td>
                  <td className="p-3 font-mono text-xs text-solar-gold">{p.sumInsured}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>
    </>
  );
}
