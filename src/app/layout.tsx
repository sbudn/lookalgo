import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { ProgressProvider, StorageNotice } from '@/components/progress-provider';
import { BackToTop } from '@/components/back-to-top';
import './globals.css';

export const metadata: Metadata = {
  title: 'algo-path · 算法学习网站',
  description: '面向零基础学习者的中文算法课程。',
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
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
