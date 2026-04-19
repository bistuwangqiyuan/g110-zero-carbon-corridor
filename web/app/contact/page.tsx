import type { Metadata } from 'next';
import { Section } from '@/components/common/section';
import { Stat } from '@/components/common/stat';
import { Mail, Phone, MapPin, Building2, Briefcase, Newspaper, Users } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { project } from '@/lib/data/project';

export const metadata: Metadata = {
  title: '联系项目部 · Contact',
  description:
    '电站项目部联系方式：投资者关系、媒体公关、合作开发、社区咨询四大窗口；地址：河北省张家口市怀来县。',
};

const channels = [
  {
    icon: Briefcase,
    title: '投资者关系',
    desc: '银行授信、产业资本、地方引导基金、绿色债券',
    email: 'investor@g110-corridor.cn',
    sla: '1 个工作日',
    tone: 'gold' as const,
  },
  {
    icon: Building2,
    title: '合作开发',
    desc: 'EPC 总承包、设备供货、运维外包、技术合作',
    email: 'partner@g110-corridor.cn',
    sla: '2 个工作日',
    tone: 'cyan' as const,
  },
  {
    icon: Newspaper,
    title: '媒体公关',
    desc: '采访邀约、稿件审阅、品牌联合、参观接待',
    email: 'media@g110-corridor.cn',
    sla: '1 个工作日',
    tone: 'violet' as const,
  },
  {
    icon: Users,
    title: '社区咨询',
    desc: '征地补偿、用工招聘、施工扰民、环境投诉',
    email: 'community@g110-corridor.cn',
    sla: '当日',
    tone: 'green' as const,
  },
];

export default function ContactPage() {
  return (
    <>
      <Section
        eyebrow="联系项目部 · Contact"
        title="4 大对外窗口 · 全部公开 SLA"
        description="不同需求请使用对应窗口：投资者关系 / 合作开发 / 媒体公关 / 社区咨询。"
        paddingY="tight"
      >
        <div className="grid gap-3 sm:grid-cols-2">
          {channels.map((c) => (
            <div key={c.title} className="surface-raised flex items-start gap-4 p-6">
              <span
                className="inline-flex size-12 shrink-0 items-center justify-center rounded-xl border border-white/10"
                style={{
                  background:
                    c.tone === 'gold'
                      ? 'rgba(245,195,66,0.15)'
                      : c.tone === 'cyan'
                        ? 'rgba(79,179,204,0.15)'
                        : c.tone === 'violet'
                          ? 'rgba(142,91,216,0.15)'
                          : 'rgba(40,193,114,0.15)',
                }}
              >
                <c.icon
                  className="size-6"
                  style={{
                    color:
                      c.tone === 'gold'
                        ? '#F5C342'
                        : c.tone === 'cyan'
                          ? '#4FB3CC'
                          : c.tone === 'violet'
                            ? '#8E5BD8'
                            : '#28C172',
                  }}
                />
              </span>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-lg text-white">{c.title}</h3>
                  <Badge tone={c.tone}>SLA {c.sla}</Badge>
                </div>
                <p className="mt-1 text-sm text-ink-300">{c.desc}</p>
                <a
                  href={`mailto:${c.email}`}
                  className="mt-3 inline-flex items-center gap-2 font-mono text-sm text-solar-gold hover:underline"
                >
                  <Mail className="size-4" /> {c.email}
                </a>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="项目部地址 · Project Office"
        title="河北 · 张家口 · 怀来"
        description={`项目实体覆盖怀来县（K0—K42.6）与下花园区（K42.6—K60.777），项目部驻地位于怀来县沙城镇。距北京 ${project.corridor.distanceToBeijingKm} km、距张家口 ${project.corridor.distanceToZhangjiakouKm} km。`}
      >
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="surface lg:col-span-2 flex flex-col gap-3 p-6">
            <h3 className="font-display text-lg text-white inline-flex items-center gap-2">
              <MapPin className="size-5 text-solar-gold" />
              电站项目部（筹）
            </h3>
            <p className="text-sm leading-7 text-ink-200">
              地址：河北省张家口市怀来县沙城镇高铁北路 G110 项目联合指挥部 B 栋 6F<br />
              邮编：075400<br />
              电话：+86 0313 6655 8000（工作日 09:00—18:00）<br />
              传真：+86 0313 6655 8001
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              <Badge tone="cyan">距北京 110 km</Badge>
              <Badge tone="cyan">距张家口 90 km</Badge>
              <Badge tone="silver">京张高铁 怀来站 12 km</Badge>
            </div>
          </div>
          <div className="surface flex flex-col gap-3 p-6">
            <h3 className="font-display text-lg text-white inline-flex items-center gap-2">
              <Phone className="size-5 text-solar-gold" />
              24×7 应急联络
            </h3>
            <p className="font-mono text-2xl text-white">+86 0313 6655 9119</p>
            <p className="text-xs text-ink-300">
              限于工程事故、电气安全、公共安全、环境污染等紧急情况。一般业务请使用上方 4 大对外窗口。
            </p>
          </div>
        </div>
      </Section>

      <Section
        eyebrow="法律 · 合规 · 数据"
        title="项目主体（待组建）"
      >
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <Stat label="业主" value="电站项目公司" detail="待组建 · 业主集团 60%" accent="silver" />
          <Stat label="合作方" value="G110 项目公司" detail="特许经营者" accent="silver" />
          <Stat label="财务边界" value="独立" detail="不并表 · 独立融资" accent="green" />
        </div>
        <div className="mt-8">
          <Button asChild variant="outline" size="md">
            <a href="mailto:legal@g110-corridor.cn">
              <Mail className="size-4" /> 法律事务：legal@g110-corridor.cn
            </a>
          </Button>
        </div>
        <p className="data-source mt-6">
          网站内容基于《张家口怀来 G110-62 公里风光电站可行性研究报告 V2.0 · 2026-04-18》编制；任何对外承诺以正式协议为准。
        </p>
      </Section>
    </>
  );
}
