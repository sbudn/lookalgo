import Link from 'next/link';
import { SiteHeader } from '@/components/site-header';
import { curriculum, lessons } from '@/generated/content';
import { chapterReviews, integratedProjects } from '@/lib/course-review';
import { SiteFooter } from '@/components/site-footer';

export const metadata = { title: '章末复习与综合练习', alternates: { canonical: '/zh-CN/review' } };

export default function ReviewPage() {
  return <>
    <SiteHeader />
    <main className="main route-page course-review" id="main-content">
      <Link className="back-link" href="/zh-CN/learn">← 返回学习路线</Link>
      <header className="page-intro"><p className="eyebrow">把知识连起来</p><h1>章末复习与综合练习</h1><p>读完一章后，先复述关键规则，再作选择、找反例。这里的复习和项目不另计课数，也不计入课程完成率。</p></header>
      <nav className="review-index" aria-label="复习目录">{curriculum.map(module => <a href={`#${module.moduleId}`} key={module.moduleId}>{module.order}. {module.title}</a>)}<a href="#projects">三个综合练习 ↓</a></nav>
      {curriculum.map(module => {
        const review = chapterReviews[module.moduleId];
        return <section className="review-chapter" id={module.moduleId} key={module.moduleId}>
          <h2>{String(module.order).padStart(2,'0')} · {module.title}</h2>
          <p className="review-terms">{review.terms}</p><p>{review.takeaway}</p><p><strong>怎样选：</strong>{review.decision}</p>
          <details className="review-answer"><summary>{review.question}</summary><p>{review.answer}</p></details>
          <Link className="text-link" href={`/zh-CN/learn#${module.moduleId}`}>回到本章课程 →</Link>
        </section>;
      })}
      <section id="projects" className="review-projects"><h2>把多节课合成一个问题</h2><p>先用小输入手算，再对照本课已有实现。完成后用边界样例与独立基准检查，不只看某一行输出。</p>
        {integratedProjects.map(project => <article className="review-project" id={project.id} key={project.id}>
          <h3>{project.title}</h3><p><strong>输入：</strong>{project.input}</p><p><strong>应得到：</strong>{project.expected}</p>
          <ol>{project.tasks.map(task => <li key={task}>{task}</li>)}</ol><p><strong>验收：</strong>{project.checks}</p>
          <div className="review-links">{project.lessons.map(id => <Link href={`/zh-CN/lessons/${id}`} key={id}>{lessons.find(lesson => lesson.lessonId === id)?.title}</Link>)}</div>
        </article>)}
      </section>
    </main>
    <SiteFooter tagline="会选择，也会解释为什么。" />
  </>;
}
