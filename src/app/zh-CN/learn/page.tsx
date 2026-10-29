import Link from 'next/link';
import { SiteHeader } from '@/components/site-header';
import { TopicArt } from '@/components/figures/topic-art';
import { courseStats, curriculum } from '@/generated/content';
import { SiteFooter } from '@/components/site-footer';

export const metadata = { title: '学习路线', alternates: { canonical: '/zh-CN/learn' } };

export default function LearnPage() {
  return <>
    <SiteHeader activePage="learn" />
    <main className="main route-page" id="main-content">
      <Link className="back-link" href="/zh-CN"><span aria-hidden="true">←</span>返回课程首页</Link>
      <header className="page-intro"><p className="eyebrow">一张地图，一次向前</p><h1>你的算法阅读路线</h1><p>{curriculum.length} 个章节，{courseStats.publishedLessons} 节已开放课程。按顺序读，或展开一个感兴趣的章节。</p></header>
      <section className="chapter-map" aria-label="课程学习路线">{curriculum.map((module, index) => <details className="route-chapter" key={module.moduleId} id={module.moduleId} open={index === 0}>
        <summary><span className="route-chapter-number">{String(module.order).padStart(2, '0')}</span><TopicArt topic={module.moduleId} /><span className="route-chapter-copy"><h2>{module.title}</h2><span>{module.summary}</span></span><span className="route-chapter-count">{module.totalLessons} 节</span><span className="chapter-chevron" aria-hidden="true">›</span></summary>
        <div className="chapter-lessons">{module.lessons.map(lesson => lesson.status === 'published' ? <Link className="map-lesson" href={`/zh-CN/lessons/${lesson.lessonId}`} key={lesson.lessonId}><span>{String(lesson.order).padStart(2, '0')}</span><strong>{lesson.title}</strong><small>{lesson.estimatedMinutes} 分钟</small><i aria-hidden="true">→</i></Link> : <div className="map-lesson is-draft" key={lesson.lessonId}><span>{String(lesson.order).padStart(2, '0')}</span><strong>{lesson.title}</strong><small>制作中</small></div>)}<Link className="text-link" href={`/zh-CN/review#${module.moduleId}`}>本章复习与自测 →</Link></div>
      </details>)}</section>
    </main>
    <SiteFooter tagline="每次读懂一点，慢慢连成一片。" />
  </>;
}
