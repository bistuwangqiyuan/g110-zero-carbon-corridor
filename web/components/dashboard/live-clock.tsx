'use client';

import * as React from 'react';

const WEEKDAYS = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];

function pad(n: number) {
  return n.toString().padStart(2, '0');
}

export function LiveClock() {
  const [now, setNow] = React.useState<Date | null>(null);

  React.useEffect(() => {
    setNow(new Date());
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const placeholder = '----年--月--日 · --:--:--';
  if (!now) {
    return (
      <span className="font-mono text-sm uppercase tracking-[0.2em] text-ink-300">
        {placeholder}
      </span>
    );
  }

  const dateStr = `${now.getFullYear()}年${pad(now.getMonth() + 1)}月${pad(now.getDate())}日`;
  const weekday = WEEKDAYS[now.getDay()];
  const timeStr = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;

  return (
    <div className="flex flex-col items-end gap-1 font-mono leading-none">
      <span className="text-xs uppercase tracking-[0.22em] text-ink-300">
        {dateStr} · {weekday}
      </span>
      <span className="text-2xl font-medium tabular-nums text-white">{timeStr}</span>
    </div>
  );
}
