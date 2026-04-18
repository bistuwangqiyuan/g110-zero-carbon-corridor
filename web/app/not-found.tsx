import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-[70vh] items-center justify-center px-6 py-24 text-center">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(79,179,204,0.18),transparent_70%)]" />
      <div className="mx-auto max-w-2xl space-y-6">
        <p className="font-mono text-xs uppercase tracking-[0.45em] text-ink-400">
          404 · OFF CORRIDOR
        </p>
        <h1 className="font-display text-display-lg text-ink-50">
          您已偏离 G110 走廊
        </h1>
        <p className="text-base text-ink-300">
          您访问的页面尚未铺设。请返回主走廊，或前往项目概况重新选择路径。
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Link
            href="/"
            className="inline-flex h-12 items-center justify-center rounded-full bg-solar-gold px-7 text-base font-medium text-corridor-deep transition-all hover:bg-solar-amber hover:shadow-glow"
          >
            返回首页
          </Link>
          <Link
            href="/about"
            className="inline-flex h-12 items-center justify-center rounded-full border border-white/15 px-7 text-base font-medium text-ink-100 transition-all hover:border-solar-gold/60 hover:text-solar-gold"
          >
            查看项目概况
          </Link>
        </div>
      </div>
    </section>
  );
}
