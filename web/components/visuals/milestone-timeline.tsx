'use client';

import { motion } from 'framer-motion';
import { milestones } from '@/lib/data/milestones';
import { Badge } from '@/components/ui/badge';

const CATEGORY_TONE: Record<string, 'gold' | 'cyan' | 'green' | 'violet' | 'silver'> = {
  前期: 'cyan',
  建设: 'gold',
  并网: 'green',
  运营: 'violet',
  收尾: 'silver',
};

export function MilestoneTimeline() {
  return (
    <ol className="relative space-y-5">
      <div
        aria-hidden
        className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-solar-gold/40 via-wind-cyan/30 to-charge-green/40 lg:left-1/2"
      />
      {milestones.map((m, idx) => {
        const flip = idx % 2 === 1;
        return (
          <motion.li
            key={m.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: idx * 0.04 }}
            viewport={{ once: true, margin: '-50px' }}
            className="relative grid grid-cols-1 gap-4 lg:grid-cols-2"
          >
            <div className={`pl-12 lg:pl-0 ${flip ? 'lg:order-2 lg:pl-12' : 'lg:pr-12 lg:text-right'}`}>
              <div className="surface-raised p-5">
                <div className={`flex items-center gap-2 ${flip ? '' : 'lg:justify-end'}`}>
                  <Badge tone={CATEGORY_TONE[m.category] ?? 'muted'}>{m.category}</Badge>
                  <span className="font-mono text-xs text-ink-300">{m.id}</span>
                </div>
                <h3 className="mt-2 font-display text-lg font-medium text-white">{m.title}</h3>
                <p className="mt-1.5 text-sm leading-6 text-ink-200">{m.description}</p>
                <ul
                  className={`mt-3 flex flex-wrap gap-1.5 text-[11px] ${flip ? '' : 'lg:justify-end'}`}
                >
                  {m.deliverables.map((d) => (
                    <li
                      key={d}
                      className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-ink-200"
                    >
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div
              className={`absolute left-4 -translate-x-1/2 lg:left-1/2 ${flip ? 'lg:translate-x-0 lg:pl-6' : 'lg:-translate-x-full lg:pr-6'}`}
            >
              <span className="block size-3 rounded-full border border-solar-gold bg-corridor-deep ring-4 ring-solar-gold/20" />
            </div>
            <div
              className={`hidden text-sm font-mono uppercase tracking-[0.2em] text-solar-gold lg:block ${flip ? 'lg:text-right lg:pr-12' : 'lg:order-2 lg:pl-12'}`}
            >
              {m.date}
            </div>
            <div className="ml-12 -mt-2 text-xs font-mono uppercase tracking-[0.2em] text-solar-gold lg:hidden">
              {m.date}
            </div>
          </motion.li>
        );
      })}
    </ol>
  );
}
