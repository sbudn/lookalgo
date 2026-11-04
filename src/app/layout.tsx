import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { ProgressProvider, StorageNotice } from '@/components/progress-provider';
import { BackToTop } from '@/components/back-to-top';
import { siteName } from '@/lib/site';
import { siteConfig } from '@/lib/site-config';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  applicationName: siteName,
  title: {
    default: `${siteName} · 算法学习网站`,
    template: `%s · ${siteName}`,
  },
  description: '面向零基础学习者的中文算法课程。',
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="zh-CN" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body>
        <ProgressProvider>
          <StorageNotice />
          {children}
          <BackToTop />
        </ProgressProvider>
      </body>
    </html>
  );
}
