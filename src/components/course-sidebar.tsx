'use client';

import Link from 'next/link';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useProgress } from '@/components/progress-provider';

type Module = { moduleId: string; order: number; title: string; lessons: { lessonId: string; title: string; order: number }[] };

export function CourseSidebar({ modules, lessonId }: { modules: Module[]; lessonId: string }) {
  const [expanded, setExpanded] = useState(false);
  const directoryRef = useRef<HTMLElement>(null);
  const currentLessonRef = useRef<HTMLAnchorElement>(null);
  const { store } = useProgress();
  useEffect(() => { store.visit(lessonId); }, [lessonId, store]);
  useLayoutEffect(() => {
    const directory = directoryRef.current;
    const currentLesson = currentLessonRef.current;
    if (!directory || !currentLesson || directory.clientHeight === 0) return;

    // 只滚动目录自身，避免把正文一起拖到当前课程的位置。
    const directoryBounds = directory.getBoundingClientRect();
    const lessonBounds = currentLesson.getBoundingClientRect();
    directory.scrollTop += lessonBounds.top - directoryBounds.top
      - (directory.clientHeight - lessonBounds.height) / 2;
  }, [lessonId, expanded]);

  return <aside className="lesson-sidebar">
    <button type="button" className="directory-toggle" aria-expanded={expanded} aria-controls="course-directory" onClick={() => setExpanded(!expanded)}>课程目录 <span aria-hidden="true">{expanded ? '−' : '+'}</span></button>
    <nav ref={directoryRef} id="course-directory" className="directory-nav" data-expanded={expanded} aria-label="课程目录">
      <p className="directory-label">数据结构与算法</p>
      {modules.map(module => <details className="sidebar-module" key={module.moduleId} open={module.lessons.some(item => item.lessonId === lessonId)}>
        <summary><span className="chapter-index">{String(module.order).padStart(2, '0')}</span><span>{module.title}</span><span className="chapter-chevron" aria-hidden="true">›</span></summary>
        <ol>{module.lessons.map(item => <li key={item.lessonId}><Link ref={item.lessonId === lessonId ? currentLessonRef : undefined} onClick={() => setExpanded(false)} className={`sidebar-lesson${item.lessonId === lessonId ? ' is-current' : ''}`} aria-current={item.lessonId === lessonId ? 'page' : undefined} href={`/zh-CN/lessons/${item.lessonId}`}><span>{String(item.order).padStart(2, '0')}</span><strong>{item.title}</strong></Link></li>)}</ol>
      </details>)}
      <Link className="sidebar-route-link" href="/zh-CN/learn">查看学习路线 <span aria-hidden="true">→</span></Link>
    </nav>
  </aside>;
}
