import * as React from 'react';

interface LogoProps extends React.SVGProps<SVGSVGElement> {
  variant?: 'default' | 'mono' | 'reverse';
  size?: number;
}

export function Logo({ variant = 'default', size = 36, ...props }: LogoProps) {
  const goldStop = variant === 'mono' ? 'currentColor' : '#F5C342';
  const cyanStop = variant === 'mono' ? 'currentColor' : '#4FB3CC';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="G110 零碳走廊 Logo"
      {...props}
    >
      <defs>
        <linearGradient id="g110-grad-outer" x1="0" y1="0" x2="48" y2="48">
          <stop offset="0%" stopColor={cyanStop} />
          <stop offset="100%" stopColor="#2C6587" />
        </linearGradient>
        <radialGradient id="g110-grad-inner" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#FFE9A8" />
          <stop offset="100%" stopColor={goldStop} />
        </radialGradient>
      </defs>
      <circle
        cx="24"
        cy="24"
        r="22"
        stroke="url(#g110-grad-outer)"
        strokeWidth="2"
      />
      <circle cx="24" cy="24" r="11" fill="url(#g110-grad-inner)" />
      <path d="M4 24 H44" stroke={goldStop} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function LogoLockup({ size = 36 }: { size?: number }) {
  return (
    <div className="flex items-center gap-2.5">
      <Logo size={size} />
      <div className="flex flex-col leading-tight">
        <span className="font-display text-base font-medium tracking-wide text-white">
          G110 零碳走廊
        </span>
        <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-ink-300">
          Zero-Carbon Corridor
        </span>
      </div>
    </div>
  );
}
