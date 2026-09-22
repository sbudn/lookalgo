import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { LessonExercises } from '@/components/lesson-exercises';
import { LessonProgressButton } from '@/components/lesson-progress-button';
import { SiteHeader } from '@/components/site-header';
import { curriculum, curriculumById, lessons, lessonsById } from '@/generated/content';
import Link from 'next/link';

type LessonPageProps = { params: Promise<{ lessonId: string }> };

export function generateStaticParams() {
  return lessons.map(lesson => ({ lessonId: lesson.lessonId }));
}

export async function generateMetadata({ params }: LessonPageProps): Promise<Metadata> {
  const { lessonId } = await params;
  const lesson = lessonsById[lessonId];
  return lesson ? { title: `${lesson.title} · algo-path`, description: lesson.summary } : {};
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
      <SiteHeader />
      <main className="main lesson-page" id="main-content">
        <Link className="back-link lesson-back-link" href="/zh-CN/learn">
          <span aria-hidden="true">←</span>
          返回学习路线
        </Link>
        <div className="lesson-page-grid">
          <aside className="lesson-sidebar">
            <nav aria-label="课程目录">
              {publishedModules.map(moduleItem => {
                const moduleLessons = lessons.filter(item => item.moduleId === moduleItem.moduleId);
                return (
                  <section className="sidebar-module" key={moduleItem.moduleId}>
                    <p className="sidebar-heading">{moduleItem.title}</p>
                    <ol>
                      {moduleLessons.map(moduleLesson => {
                        const isCurrent = moduleLesson.lessonId === lesson.lessonId;
                        return (
                          <li key={moduleLesson.lessonId}>
                            <Link aria-current={isCurrent ? 'page' : undefined} className={isCurrent ? 'sidebar-lesson is-current' : 'sidebar-lesson'} href={`/zh-CN/lessons/${moduleLesson.lessonId}`}>
                              <span>{String(moduleLesson.order).padStart(2, '0')}</span>
                              <strong>{moduleLesson.title}</strong>
                            </Link>
                          </li>
                        );
                      })}
                    </ol>
                  </section>
                );
              })}
              <Link className="sidebar-route-link" href="/zh-CN/learn">查看学习路线 <span aria-hidden="true">→</span></Link>
            </nav>
          </aside>

          <article className="lesson-layout">
            <header className="lesson-header">
              <p className="eyebrow">{courseModule?.title ?? '课程'} · 第 {String(lesson.order).padStart(2, '0')} 课 · {lesson.estimatedMinutes} 分钟</p>
              <h1>{lesson.title}</h1>
              <p className="lesson-summary">{lesson.summary}</p>
              <div className="objectives">
                <p>完成本课后，你可以：</p>
                <ul>{lesson.objectives.map(objective => <li key={objective}>{objective}</li>)}</ul>
              </div>
            </header>
            <div className="lesson-content">
              <Content components={{ LessonExercises: () => <LessonExercises exercises={lesson.exercises} lessonId={lesson.lessonId} /> }} />
            </div>
            <LessonProgressButton lessonId={lesson.lessonId} />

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
                  <small>已完成当前课程</small>
                  <strong>返回学习路线 →</strong>
                </Link>
              )}
            </nav>
          </article>
        </div>
      </main>
    </>
  );
}
