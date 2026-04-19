'use client';

import * as React from 'react';
import Link from 'next/link';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import { LogoLockup } from '@/components/icons/logo';
import { Button } from '@/components/ui/button';
import { navigation, type NavItem } from '@/lib/data/nav';
import { cn } from '@/lib/utils';

export function Header() {
  const [open, setOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={cn(
        'sticky top-0 z-40 border-b transition-colors',
        scrolled
          ? 'border-white/10 bg-corridor-deep/85 backdrop-blur-xl'
          : 'border-transparent bg-corridor-deep/40 backdrop-blur-md',
      )}
    >
      <div className="container-default flex h-16 items-center justify-between gap-4">
        <Link href="/overview/" aria-label="返回项目门户">
          <LogoLockup size={32} />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="主导航">
          {navigation.slice(0, 7).map((item) => (
            <NavLink key={item.label} item={item} />
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild size="sm" variant="primary" className="hidden lg:inline-flex">
            <Link href="/investors/">
              投资者关系
              <ArrowRight className="size-4" />
            </Link>
          </Button>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="inline-flex size-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-ink-100 lg:hidden"
            aria-label="打开菜单"
          >
            <Menu className="size-5" />
          </button>
        </div>
      </div>

      {open ? <MobileMenu onClose={() => setOpen(false)} /> : null}
    </header>
  );
}

function NavLink({ item }: { item: NavItem }) {
  const hasChildren = !!item.children?.length;
  if (!hasChildren) {
    return (
      <Link
        href={item.href}
        className="rounded-full px-3 py-2 text-sm text-ink-100 transition-colors hover:bg-white/5 hover:text-white"
      >
        {item.label}
      </Link>
    );
  }
  return (
    <div className="group relative">
      <button
        type="button"
        className="inline-flex items-center gap-1 rounded-full px-3 py-2 text-sm text-ink-100 transition-colors hover:bg-white/5 hover:text-white"
      >
        {item.label}
        <ChevronDown className="size-3.5 transition-transform group-hover:rotate-180" />
      </button>
      <div className="invisible absolute left-1/2 top-full z-30 mt-2 w-80 -translate-x-1/2 opacity-0 transition group-hover:visible group-hover:opacity-100">
        <div className="surface-raised mt-1 rounded-2xl p-2">
          {item.children!.map((child) => (
            <Link
              key={child.href}
              href={child.href}
              className="flex flex-col gap-0.5 rounded-xl px-3 py-2.5 text-sm transition-colors hover:bg-white/5"
            >
              <span className="text-white">{child.label}</span>
              {child.description ? (
                <span className="text-xs text-ink-300">{child.description}</span>
              ) : null}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

function MobileMenu({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal>
      <div className="absolute inset-0 bg-black/70 backdrop-blur" onClick={onClose} />
      <div className="absolute right-0 top-0 flex h-full w-[88%] max-w-sm flex-col bg-corridor-deep border-l border-white/10 shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <LogoLockup size={28} />
          <button
            type="button"
            onClick={onClose}
            className="inline-flex size-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-ink-100"
            aria-label="关闭菜单"
          >
            <X className="size-4" />
          </button>
        </div>
        <nav className="flex-1 overflow-y-auto px-3 py-4" aria-label="移动端导航">
          <ul className="flex flex-col gap-1">
            {navigation.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  onClick={onClose}
                  className="flex flex-col gap-0.5 rounded-xl px-4 py-3 text-base text-white hover:bg-white/5"
                >
                  <span>{item.label}</span>
                  {item.description ? (
                    <span className="text-xs text-ink-300">{item.description}</span>
                  ) : null}
                </Link>
                {item.children?.length ? (
                  <ul className="ml-4 border-l border-white/5 pl-3 text-sm">
                    {item.children.map((child) => (
                      <li key={child.href}>
                        <Link
                          href={child.href}
                          onClick={onClose}
                          className="block rounded-lg px-3 py-2 text-ink-200 hover:bg-white/5 hover:text-white"
                        >
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
          </ul>
        </nav>
        <div className="border-t border-white/10 p-4">
          <Button asChild variant="primary" size="md" className="w-full">
            <Link href="/investors/" onClick={onClose}>
              投资者关系 / 下载中心
              <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
