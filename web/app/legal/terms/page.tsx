import type { Metadata } from 'next';
import Link from 'next/link';
import { Section } from '@/components/common/section';

export const metadata: Metadata = {
  title: '法律声明',
  description: 'G110 零碳走廊官方网站法律声明（占位稿，上线前须经法务审定）。',
};

export default function TermsPage() {
  return (
    <Section
      eyebrow="Legal"
      title="法律声明（占位稿）"
      description="本网站所载技术参数、财务指标与情景分析均源自《可行性研究报告》及项目组内部模型，不构成要约或承诺。投资与合作决策应以正式协议与批复文件为准。"
      paddingY="tight"
    >
      <div className="prose prose-invert max-w-none text-sm leading-7 text-ink-200">
        <p>
          本站使用的氛围摄影与矢量示意图仅用于版式与阅读辅助，不代表工程现场。详见{' '}
          <Link href="/media-credits/" className="text-solar-gold hover:underline">
            摄影与示意图清单
          </Link>
          。
        </p>
        <p className="mt-4">
          <Link href="/" className="text-solar-gold hover:underline">
            返回首页
          </Link>
        </p>
      </div>
    </Section>
  );
}
