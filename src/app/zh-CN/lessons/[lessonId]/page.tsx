import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { LessonExercises } from '@/components/lesson-exercises';
import { CourseSidebar } from '@/components/course-sidebar';
import { LessonToc } from '@/components/lesson-toc';
import { LessonScrollReset } from '@/components/lesson-scroll-reset';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { curriculum, curriculumById, lessons, lessonsById } from '@/generated/content';
import Link from 'next/link';

type LessonPageProps = { params: Promise<{ lessonId: string }> };

export function generateStaticParams() {
  return lessons.map(lesson => ({ lessonId: lesson.lessonId }));
}

export async function generateMetadata({ params }: LessonPageProps): Promise<Metadata> {
  const { lessonId } = await params;
  const lesson = lessonsById[lessonId];
  return lesson ? { title: lesson.title, description: lesson.summary, alternates: { canonical: `/zh-CN/lessons/${lesson.lessonId}` } } : {};
}

export default async function LessonPage({ params }: LessonPageProps) {
  const { lessonId } = await params;
  const lesson = lessonsById[lessonId];
  if (!lesson) notFound();
  const Content = lesson.Content;
  const courseModule = curriculumById[lesson.moduleId];
  const lessonIndex = lessons.findIndex(item => item.lessonId === lesson.lessonId);
  const previousLesson = lessons[lessonIndex - 1];
  const nextLesson = lessons[lessonIndex + 1];
  const publishedModules = curriculum.filter(item => lessons.some(itemLesson => itemLesson.moduleId === item.moduleId));

  return (
    <>
      <LessonScrollReset lessonId={lesson.lessonId} />
      <SiteHeader />
      <main className="main lesson-page" id="main-content">
        <Link className="back-link lesson-back-link" href="/zh-CN/learn">
          <span aria-hidden="true">←</span>
          返回学习路线
        </Link>
        <div className="lesson-page-grid">
          <CourseSidebar key={lesson.lessonId} lessonId={lesson.lessonId} modules={publishedModules.map(module => ({ moduleId: module.moduleId, title: module.title, order: module.order, lessons: lessons.filter(item => item.moduleId === module.moduleId).map(item => ({ lessonId: item.lessonId, title: item.title, order: item.order })) }))} />

          <article className="lesson-layout">
            <header className="lesson-header">
              <p className="eyebrow">{courseModule?.title ?? '课程'} · 第 {String(lesson.order).padStart(2, '0')} 课 · {lesson.estimatedMinutes} 分钟</p>
              <h1>{lesson.title}</h1>
              <p className="lesson-summary">{lesson.summary}</p>
              <details className="objectives">
                <summary>本课学习目标 <span>{lesson.objectives.length} 个要点</span></summary>
                <ul>{lesson.objectives.map(objective => <li key={objective}>{objective}</li>)}</ul>
              </details>
            </header>
            <div className="lesson-content">
              <Content components={{ LessonExercises: () => <LessonExercises exercises={lesson.exercises} lessonId={lesson.lessonId} /> }} />
            </div>

            <nav className="lesson-pagination" aria-label="相邻课程">
              {previousLesson ? (
                <Link className="lesson-page-link previous" href={`/zh-CN/lessons/${previousLesson.lessonId}`}>
                  <small>← 上一课</small>
                  <strong>{previousLesson.title}</strong>
                </Link>
              ) : <span />}
              {nextLesson ? (
                <Link className="lesson-page-link next" href={`/zh-CN/lessons/${nextLesson.lessonId}`}>
                  <small>下一课 →</small>
                  <strong>{nextLesson.title}</strong>
                </Link>
              ) : (
                <Link className="lesson-page-link next" href="/zh-CN/learn">
                  <small>已到最后一课</small>
                  <strong>返回学习路线 →</strong>
                </Link>
              )}
            </nav>
          </article>
          <LessonToc key={`toc-${lesson.lessonId}`} />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
