import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { SiteHeader } from '@/components/site-header';
import { courseStats, curriculum } from '@/generated/content';
import { feedbackLabel, feedbackUrl } from '@/lib/support';
import { SiteFooter } from '@/components/site-footer';
import { siteName } from '@/lib/site';
import packageInfo from '../../../../package.json';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: '关于网站',
  alternates: { canonical: '/zh-CN/about' },
  description: `了解${siteName}：以图解、交互演示和 Python / C 代码，陪你逐步建立数据结构与算法直觉。`,
};

const features = ['图解与交互演示', 'Python / C 代码对照', '本地保存学习记录'];

export default function AboutPage() {
  return <>
    <SiteHeader activePage="about" />
    <main className={`main ${styles.page}`} id="main-content">
      <header className={styles.intro}>
        <p className="eyebrow">每一步理解，都值得</p>
        <h1>关于网站</h1>
        <p>让抽象的知识，变得清晰。</p>
      </header>

      <section className={styles.overview} aria-labelledby="about-site-title">
        <div className={styles.overviewHeader}>
          <Image className={styles.logo} src="/icon.svg" alt="" width={60} height={60} unoptimized />
          <div className={styles.identity}>
            <h2 id="about-site-title">{siteName}</h2>
            <span className={styles.version}>v{packageInfo.version} · 持续更新</span>
          </div>
          <Link className={`text-link ${styles.courseLink}`} href="/zh-CN/learn">浏览课程 <span aria-hidden="true">→</span></Link>
        </div>
        <p className={styles.description}>
          面向零基础学习者的中文数据结构与算法教程。用一幅图理解结构，用一步演示看清过程，
          再对照代码动手思考，慢慢建立你的算法直觉。
        </p>
        <ul className={styles.features}>
          {features.map(feature => <li key={feature}>
            <svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><circle cx="10" cy="10" r="7.5" /><path d="m6.7 10 2.2 2.2 4.4-4.5" /></svg>
            {feature}
          </li>)}
        </ul>
        <div className={styles.overviewFooter}>
          <div className={styles.credit}>
            <span>设计与开发</span>
            <span className={styles.signaturePlaceholder} role="img" aria-label="开发者署名占位，待补充" />
          </div>
          <span>{curriculum.length} 个章节 <span className={styles.dot}>·</span> {courseStats.publishedLessons} 节课程</span>
        </div>
      </section>

      <section className={styles.contact} aria-labelledby="contact-title">
        <header className={styles.contactHeader}>
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 9h10a4 4 0 0 1 4 4v5H4V9Z" /><path d="M8 9V6a3 3 0 0 1 6 0v3M9 18v4M18 7V3h3v4h-3Zm0 0v6" /></svg>
          <h2 id="contact-title">联系与反馈 <span>/ Contact</span></h2>
        </header>
        <div className={styles.contactRow}>
          <span className={styles.mailIcon} aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
          </span>
          <div className={styles.contactCopy}>
            <h3>Bug 反馈 &amp; 建议</h3>
            <p>欢迎反馈问题、提出建议。</p>
          </div>
          <a className={styles.emailLink} href={feedbackUrl}>{feedbackLabel}<span aria-hidden="true"> ↗</span></a>
        </div>
      </section>
    </main>
    <SiteFooter />
  </>;
}
