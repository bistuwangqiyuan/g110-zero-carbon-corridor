import Link from 'next/link';
import { LogoLockup } from '@/components/icons/logo';
import { footerNav } from '@/lib/data/nav';
import { project } from '@/lib/data/project';

export function Footer() {
  return (
    <footer className="relative border-t border-white/8 bg-corridor-deep">
      <div className="absolute inset-x-0 -top-px h-px corridor-line" />
      <div className="container-default py-16">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_repeat(4,_1fr)]">
          <div className="space-y-4">
            <LogoLockup size={36} />
            <p className="max-w-xs text-sm leading-6 text-ink-300">
              {project.subtitleCN}。位于河北省张家口市怀来县与下花园区，
              60.777 公里走廊上承载光伏 80 MWp / 风电 100 MW / 储能 18 MW·36 MWh /
              充换电 5 MW / 智慧灯杆 200 套，年发电量约 4.05 亿千瓦时。
            </p>
            <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-ink-300">
              {project.brandEn}
            </p>
          </div>
          {Object.values(footerNav).map((group) => (
            <nav key={group.title} aria-label={group.title}>
              <h3 className="mb-4 text-xs font-medium uppercase tracking-[0.2em] text-solar-gold/90">
                {group.title}
              </h3>
              <ul className="space-y-2.5">
                {group.items.map((it) => (
                  <li key={it.label}>
                    <Link
                      href={it.href}
                      className="text-sm text-ink-200 transition-colors hover:text-white"
                    >
                      {it.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-12 border-t border-white/5 pt-8">
          <div className="flex flex-col gap-4 text-xs text-ink-300 lg:flex-row lg:items-center lg:justify-between">
            <p>
              © 2026 {project.brandShort} · 项目代号 {project.code}。本网站对外披露口径基于
              基准情景；激进/极限情景仅作内部参考，不构成对外承诺。
            </p>
            <div className="flex flex-wrap gap-x-4 gap-y-1">
              <span>京 ICP 备 待办 号</span>
              <span>京公网安备 待办 号</span>
              <Link href="/media-credits/" className="hover:text-white">
                摄影与示意图
              </Link>
              <Link href="/legal/privacy/" className="hover:text-white">
                隐私政策
              </Link>
              <Link href="/legal/terms/" className="hover:text-white">
                法律声明
              </Link>
            </div>
          </div>
          <p className="mt-4 text-[11px] font-mono leading-5 text-ink-300/80">
            数据来源：《张家口怀来 G110-62 公里风光电站可行性研究报告》{project.parties.feasibilityVersion}
            ；所有图表均带来源标注，全部财务测算独立完成、不引用 G110 主体特许经营财务模型。
          </p>
        </div>
      </div>
    </footer>
  );
}
