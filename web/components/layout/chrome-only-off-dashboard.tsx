'use client';

import * as React from 'react';
import { usePathname } from 'next/navigation';

const HIDDEN_ROUTES = new Set(['/', '']);

export function ChromeOnlyOffDashboard({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const normalized = (pathname ?? '/').replace(/\/+$/, '') || '/';
  if (HIDDEN_ROUTES.has(normalized)) return null;
  return <>{children}</>;
}
