'use client';

import * as React from 'react';
import { Logo } from '@/components/icons/logo';
import { cn } from '@/lib/utils';

const STORAGE_KEY = 'g110-corridor-auth-v1';
const STORAGE_VALUE = 'unlocked';
const PASSWORD = '88888888';

export function PasswordGate({ children }: { children: React.ReactNode }) {
  const [unlocked, setUnlocked] = React.useState(false);
  const [hydrated, setHydrated] = React.useState(false);
  const [value, setValue] = React.useState('');
  const [error, setError] = React.useState<string | null>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    setHydrated(true);
    try {
      if (typeof window !== 'undefined') {
        const stored = window.sessionStorage.getItem(STORAGE_KEY);
        if (stored === STORAGE_VALUE) {
          setUnlocked(true);
          return;
        }
      }
    } catch {
      // ignore
    }
    requestAnimationFrame(() => inputRef.current?.focus());
  }, []);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (value === PASSWORD) {
      try {
        window.sessionStorage.setItem(STORAGE_KEY, STORAGE_VALUE);
      } catch {
        // ignore storage errors
      }
      setUnlocked(true);
      setError(null);
    } else {
      setError('密码错误，请重新输入');
      setValue('');
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }

  if (!hydrated) {
    return (
      <div className="fixed inset-0 z-[100] flex items-center justify-center bg-corridor-deep">
        <div className="size-12 animate-pulse-soft rounded-full border border-solar-gold/30" />
      </div>
    );
  }

  if (unlocked) {
    return <>{children}</>;
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-corridor-deep">
      {/* atmospheric backdrop */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-corridor-hero opacity-60" />
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div className="absolute -top-40 left-1/2 h-[640px] w-[1100px] -translate-x-1/2 bg-solar-aurora opacity-70" />
        <div className="absolute inset-x-0 top-1/2 h-px corridor-line" />
        <div className="absolute -bottom-40 left-1/2 h-[420px] w-[900px] -translate-x-1/2 rounded-full bg-wind-cyan/10 blur-3xl" />
      </div>

      <div className="relative w-full max-w-md px-6">
        <div className="surface-raised flex flex-col gap-7 px-7 py-9 sm:px-9 sm:py-10">
          <div className="flex items-center gap-3">
            <Logo size={44} />
            <div className="flex flex-col leading-tight">
              <span className="font-display text-lg font-medium text-white">G110 零碳走廊</span>
              <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-solar-gold/90">
                Zero-Carbon Corridor · Secure Portal
              </span>
            </div>
          </div>

          <div className="space-y-2">
            <p className="eyebrow">访问授权 · Authorized Access</p>
            <h1 className="font-display text-2xl font-medium leading-snug text-white">
              请输入访问密码
            </h1>
            <p className="text-sm leading-6 text-ink-300">
              本站为政府评审与投资者尽调专用门户，所有内容受访问控制保护。如需密码请联系项目部。
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-3">
            <label htmlFor="site-password" className="sr-only">
              访问密码
            </label>
            <input
              ref={inputRef}
              id="site-password"
              type="password"
              inputMode="numeric"
              autoComplete="off"
              spellCheck={false}
              value={value}
              onChange={(e) => {
                setValue(e.target.value);
                if (error) setError(null);
              }}
              placeholder="请输入 8 位访问密码"
              aria-invalid={!!error}
              className={cn(
                'w-full rounded-xl border bg-corridor-night/70 px-4 py-3 font-mono text-base tracking-[0.4em] text-white placeholder:text-ink-400 placeholder:tracking-normal placeholder:font-sans',
                'transition-colors focus:outline-none focus:ring-0',
                error
                  ? 'border-risk-red/60 focus:border-risk-red'
                  : 'border-white/10 focus:border-solar-gold/60',
              )}
            />
            {error ? (
              <p className="text-xs text-risk-red" role="alert">
                {error}
              </p>
            ) : (
              <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-ink-400">
                Session-only · 关闭浏览器后需要重新认证
              </p>
            )}
            <button
              type="submit"
              className={cn(
                'mt-2 inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3',
                'bg-gradient-to-r from-solar-amber via-solar-gold to-solar-glow',
                'font-display text-base font-medium tracking-wide text-corridor-deep',
                'shadow-glow transition-transform hover:scale-[1.01] active:scale-[0.99]',
              )}
            >
              进入门户
            </button>
          </form>

          <div className="flex items-center justify-between border-t border-white/5 pt-5 text-[11px] font-mono uppercase tracking-[0.18em] text-ink-400">
            <span className="inline-flex items-center gap-2">
              <span className="size-1.5 animate-pulse-soft rounded-full bg-charge-green" />
              系统在线
            </span>
            <span>ZJK-HL-G110-RPV</span>
          </div>
        </div>

        <p className="mt-5 text-center text-[11px] font-mono uppercase tracking-[0.2em] text-ink-400">
          © 2026 G110 Zero-Carbon Corridor · All rights reserved
        </p>
      </div>
    </div>
  );
}
