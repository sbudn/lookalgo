import Link from 'next/link';
import { SiteHeader } from '@/components/site-header';
import { courseStats, curriculum, curriculumById, lessons } from '@/generated/content';

export default function ChineseHomePage() {
  const firstLesson = lessons[0];

  return (
    <>
      <SiteHeader />
      <main className="main" id="main-content">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow">Python 算法入门 · 第 01 章</p>
            <h1 id="hero-title">把抽象的算法，<span>学成看得见的步骤。</span></h1>
            <p className="hero-description">从 Python 基础开始，沿着清晰的课程顺序阅读、动手和验证，慢慢建立能继续往下学的算法直觉。</p>
            <div className="actions">
              <Link className="button button-primary" href="/zh-CN/learn">开始学习 <span aria-hidden="true">→</span></Link>
              {firstLesson && <Link className="button button-secondary" href={`/zh-CN/lessons/${firstLesson.lessonId}`}>直接阅读第一课 <span aria-hidden="true">↗</span></Link>}
            </div>
            <dl className="hero-stats" aria-label="当前课程数据">
              <div><dt>{courseStats.publishedLessons}</dt><dd>已发布课程</dd></div>
              <div><dt>{courseStats.publishedMinutes} 分钟</dt><dd>系统入门</dd></div>
              <div><dt>{courseStats.publishedExercises} 道</dt><dd>即时练习</dd></div>
            </dl>
          </div>
          <div className="hero-code" aria-label="Python 列表状态示意">
            <div className="code-window">
              <div className="code-window-bar"><span /><span /><span /><b>lesson_01.py</b></div>
              <pre><code><span className="code-keyword">scores</span> = [<span className="code-number">60</span>, <span className="code-number">80</span>, <span className="code-number">90</span>]{'\n'}<span className="code-keyword">scores</span>[<span className="code-number">1</span>] = <span className="code-number">85</span></code></pre>
              <div className="array-visual" aria-hidden="true">
                <span><small>0</small>60</span>
                <span className="is-updated"><small>1</small>85</span>
                <span><small>2</small>90</span>
              </div>
              <p><i aria-hidden="true" />索引 1 的值从 80 变为 85</p>
            </div>
          </div>
        </section>

        <section className="section" aria-labelledby="published-lessons">
          <div className="section-heading">
            <div>
              <p className="section-kicker">现在可以开始</p>
              <h2 id="published-lessons">已发布课程</h2>
            </div>
            <Link className="text-link" href="/zh-CN/learn">查看学习路线 <span aria-hidden="true">→</span></Link>
          </div>
          <div className="course-rows">
            {lessons.map(lesson => {
              const courseModule = curriculumById[lesson.moduleId];
              return (
                <Link className="course-row" href={`/zh-CN/lessons/${lesson.lessonId}`} key={lesson.lessonId}>
                  <span className="course-row-order">{String(lesson.order).padStart(2, '0')}</span>
                  <span className="course-row-module">{courseModule?.title ?? '课程'}</span>
                  <span className="course-row-copy"><strong>{lesson.title}</strong><small>{lesson.summary}</small></span>
                  <span className="course-row-meta">{lesson.estimatedMinutes} 分钟 · {lesson.objectives.length} 个目标</span>
                  <span className="course-row-arrow" aria-hidden="true">→</span>
                </Link>
              );
            })}
          </div>
        </section>

        <section className="section route-preview" aria-labelledby="route-preview-title">
          <div className="section-heading">
            <div>
              <p className="section-kicker">完整路线预览</p>
              <h2 id="route-preview-title">从第一行代码，到算法思维</h2>
            </div>
            <span className="route-total">共 {courseStats.totalLessons} 节课程</span>
          </div>
          <div className="module-grid">
            {curriculum.map(module => (
              <article className="module-tile" key={module.moduleId}>
                <span className="module-number">{String(module.order).padStart(2, '0')}</span>
                <h3>{module.title}</h3>
                <p>{module.summary}</p>
                <span className="module-status">
                  {module.publishedLessons ? `${module.publishedLessons} 节已发布` : '制作中'}
                  {module.publishedLessons < module.totalLessons && ` · ${module.totalLessons - module.publishedLessons} 节制作中`}
                </span>
              </article>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
