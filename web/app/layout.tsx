import type { Metadata, Viewport } from 'next';
import { Inter, Noto_Sans_SC, Noto_Serif_SC, JetBrains_Mono } from 'next/font/google';
import { TopBar } from '@/components/layout/topbar';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { ChromeOnlyOffDashboard } from '@/components/layout/chrome-only-off-dashboard';
import { PasswordGate } from '@/components/auth/password-gate';
import { project } from '@/lib/data/project';
import { cn } from '@/lib/utils';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const notoSansSC = Noto_Sans_SC({
  subsets: ['latin'],
  weight: ['300', '400', '500', '700'],
  display: 'swap',
  variable: '--font-noto-sans-sc',
});

const notoSerifSC = Noto_Serif_SC({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  display: 'swap',
  variable: '--font-noto-serif-sc',
});

const mono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-mono',
});

export const metadata: Metadata = {
  title: {
    default: `${project.brandShort} · ${project.fullName}`,
    template: `%s · ${project.brandShort}`,
  },
  description: project.meta.description,
  keywords: [...project.meta.keywords],
  metadataBase: new URL(project.meta.url),
  openGraph: {
    title: project.brandShort,
    description: project.meta.description,
    locale: 'zh_CN',
    type: 'website',
    siteName: project.meta.siteName,
    images: [
      {
        url: '/og-image.svg',
        width: 1200,
        height: 630,
        alt: project.brandShort,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: project.brandShort,
    description: project.meta.description,
    images: ['/og-image.svg'],
  },
  icons: {
    icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: '#070C12',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="zh-CN"
      className={cn(
        inter.variable,
        notoSansSC.variable,
        notoSerifSC.variable,
        mono.variable,
        'dark',
      )}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-corridor-deep font-sans text-ink-100 antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-solar-gold focus:px-3 focus:py-2 focus:text-corridor-deep"
        >
          跳到主内容
        </a>
        <PasswordGate>
          <ChromeOnlyOffDashboard>
            <TopBar />
            <Header />
          </ChromeOnlyOffDashboard>
          <main id="main" className="relative">
            {children}
          </main>
          <ChromeOnlyOffDashboard>
            <Footer />
          </ChromeOnlyOffDashboard>
        </PasswordGate>
      </body>
    </html>
  );
}
