import Link from 'next/link';
import { SiteHeader } from '@/components/site-header';
import { courseStats, curriculum, lessons } from '@/generated/content';

export const metadata = { title: '学习路线 · algo-path' };

export default function LearnPage() {
  const currentModuleId = curriculum.find(module => module.publishedLessons > 0)?.moduleId;

  return (
    <>
      <SiteHeader />
      <main className="main route-page" id="main-content">
        <Link className="back-link" href="/zh-CN">
          <span aria-hidden="true">←</span>
          返回课程首页
        </Link>
        <header className="page-intro">
          <p className="eyebrow">课程地图 · 已发布 {courseStats.publishedLessons} / {courseStats.totalLessons}</p>
          <h1>沿着一条线，建立算法直觉。</h1>
          <p>每节课都可以独立阅读；按下面的路径完成，概念之间会衔接得更顺畅。已发布的课程可以直接开始，制作中的模块只作为路线预览。</p>
        </header>

        <section className="learning-map" aria-label="课程学习路线">
          {curriculum.map(module => {
            const moduleLessons = lessons.filter(lesson => lesson.moduleId === module.moduleId);
            const remainingLessons = module.totalLessons - module.publishedLessons;
            const isCurrent = module.moduleId === currentModuleId;
            return (
              <article className={isCurrent ? 'learning-module is-current' : 'learning-module'} key={module.moduleId}>
                <div className="learning-module-summary">
                  <span className="learning-module-number">{String(module.order).padStart(2, '0')}</span>
                  <div>
                    <p className="module-label">{isCurrent ? '当前单元' : module.publishedLessons ? '已开放学习' : '接下来'}</p>
                    <h2>{module.title}</h2>
                    <p>{module.summary}</p>
                    <span className="module-meta">{module.publishedLessons ? `${module.publishedLessons} 节 · ${module.publishedMinutes} 分钟` : '课程制作中'}</span>
                  </div>
                </div>
                <div className="learning-module-lessons">
                  {moduleLessons.map(lesson => (
                    <Link className="map-lesson" href={`/zh-CN/lessons/${lesson.lessonId}`} key={lesson.lessonId}>
                      <span>{String(lesson.order).padStart(2, '0')}</span>
                      <strong>{lesson.title}</strong>
                      <small>{lesson.estimatedMinutes} 分钟</small>
                      <i aria-hidden="true">→</i>
                    </Link>
                  ))}
                  {remainingLessons > 0 && <p className="module-in-progress">{remainingLessons} 节课程正在制作中，完成后会在这里开放。</p>}
                </div>
              </article>
            );
          })}
        </section>
      </main>
    </>
  );
}
