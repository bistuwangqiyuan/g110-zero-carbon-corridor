'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { heroAtmosphere } from '@/lib/data/site-media';
import { project } from '@/lib/data/project';

const KPIS = [
  { label: '总并网装机', value: '198', unit: 'MW' },
  { label: '动态总投资', value: '7.11', unit: '亿元' },
  { label: '走廊长度', value: '60.777', unit: 'km' },
  { label: '年发电量', value: '4.05', unit: '亿千瓦时' },
  { label: '年减排 CO₂', value: '28.4', unit: '万吨' },
  { label: '计划并网', value: '2028', unit: '-09' },
];

export function HeroCorridor() {
  return (
    <section className="relative isolate overflow-hidden bg-corridor-deep pt-12 sm:pt-16 lg:pt-20">
      {/* background */}
      <div className="pointer-events-none absolute inset-0">
        <Image
          src={heroAtmosphere.src}
          alt={heroAtmosphere.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-[0.32]"
          unoptimized
        />
        <div className="absolute inset-0 grid-bg opacity-40" />
        <div className="absolute -top-40 left-1/2 h-[640px] w-[1200px] -translate-x-1/2 bg-solar-aurora opacity-60" />
        <div className="absolute -bottom-32 left-0 right-0 h-64 bg-gradient-to-t from-corridor-deep via-corridor-night/60 to-transparent" />
        <div className="absolute inset-x-0 bottom-24 h-px corridor-line" />
      </div>

      <div className="container-default relative">
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="eyebrow"
        >
          国家级 · 交通能源融合示范 · 张家口可再生能源示范区
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.05 }}
          className="mt-4 max-w-5xl font-display text-display-2xl font-medium leading-[1.05] tracking-tight text-white"
        >
          {project.taglineCN}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="mt-6 max-w-3xl text-base leading-7 text-ink-200 sm:text-lg"
        >
          国内首个真正路衍式风光储充一体化清洁能源走廊。依托 G110 国道 60.777 公里
          路基边坡 / 桥下空间 / 隧道洞口 / 路衍设施屋顶/车棚 / 综合管廊以及 10 块小型飞地，
          建设光伏 80 MWp、双轴混合风电 100 MW、构网型储能 18 MW/36 MWh、充换电 5 MW 与
          智慧灯杆 200 套，构建"路 · 光 · 风 · 储 · 充 · 网 · 算"七位一体的零碳走廊。
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="mt-8 flex flex-wrap gap-3"
        >
          <Button asChild variant="primary" size="lg">
            <Link href="/economics/">
              查看 IRR 9.8% / 回收 6.1 年（基准）
              <ArrowRight className="size-4" />
            </Link>
          </Button>
          <Button asChild variant="secondary" size="lg">
            <Link href="/investors/#downloads">
              <Download className="size-4" />
              下载执行摘要
            </Link>
          </Button>
        </motion.div>

        <motion.dl
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.7 }}
          className="mt-14 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-white/10 pt-10 sm:grid-cols-3 lg:grid-cols-6"
        >
          {KPIS.map((k, i) => (
            <motion.div
              key={k.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 + i * 0.06 }}
              className="flex flex-col"
            >
              <dt className="text-[11px] font-medium uppercase tracking-[0.18em] text-ink-300">
                {k.label}
              </dt>
              <dd className="mt-2 flex items-baseline gap-1.5">
                <span className="font-display text-3xl font-semibold text-white lg:text-4xl">
                  {k.value}
                </span>
                <span className="text-xs text-ink-200">{k.unit}</span>
              </dd>
            </motion.div>
          ))}
        </motion.dl>
      </div>

      {/* horizon line */}
      <div className="relative mt-16 h-24 lg:h-32">
        <div className="absolute inset-x-0 bottom-0 h-px corridor-line" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-corridor-night/40 to-corridor-deep" />
      </div>
    </section>
  );
}
