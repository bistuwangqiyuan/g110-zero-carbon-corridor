import type { Metadata } from 'next';
import Link from 'next/link';
import { Section } from '@/components/common/section';

export const metadata: Metadata = {
  title: '隐私政策',
  description: 'G110 零碳走廊官方网站隐私政策（占位稿，上线前须经法务审定）。',
};

export default function PrivacyPage() {
  return (
    <Section
      eyebrow="Legal"
      title="隐私政策（占位稿）"
      description="本页为站点结构预留的法律文本占位。正式对外发布前，应由项目公司法务依据《个人信息保护法》等适用法规审定全文。"
      paddingY="tight"
    >
      <div className="prose prose-invert max-w-none text-sm leading-7 text-ink-200">
        <p>
          若您通过联系表单或邮件自愿提交个人信息，我们仅将用于项目沟通与合规存档；不向第三方出售个人数据。具体处理目的、保存期限与权利行使方式，以审定版为准。
        </p>
        <p className="mt-4">
          <Link href="/contact/" className="text-solar-gold hover:underline">
            返回联系页
          </Link>
        </p>
      </div>
    </Section>
  );
}
