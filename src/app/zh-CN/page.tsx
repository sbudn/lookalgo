import Link from 'next/link';
import { SiteHeader } from '@/components/site-header';
import { HeroIllustration, TopicArt } from '@/components/figures/topic-art';
import { courseStats, curriculum, lessons } from '@/generated/content';
import { SiteFooter } from '@/components/site-footer';

export const metadata = { alternates: { canonical: '/zh-CN' } };

const topics = [
  { id: 'arrays-strings', title: '数组与字符串', description: '从一个下标，找到数据的位置。', lesson: 'array-string' },
  { id: 'linked-lists', title: '链表', description: '沿着连接，理解节点之间的关系。', lesson: 'linked-list' },
  { id: 'sequence-techniques', title: '序列处理技巧', description: '移动边界，积累区间里的答案。', lesson: 'two-pointers' },
  { id: 'trees', title: '树结构', description: '从根出发，看见数据的层次。', lesson: 'tree-basics' },
  { id: 'graphs', title: '图与遍历', description: '把复杂关系，变成节点和边。', lesson: 'graph-basics' },
  { id: 'sorting', title: '排序算法', description: '观察一次交换，直到井然有序。', lesson: 'bubble-sort' },
  { id: 'searching', title: '查找算法', description: '缩小范围，让答案慢慢浮现。', lesson: 'binary-search' },
  { id: 'string-matching', title: '字符串匹配', description: '利用已知前缀，跳过重复比较。', lesson: 'string-matching-basics' },
];

export default function ChineseHomePage() {
  const firstLesson = lessons[0];
  return <>
    <SiteHeader activePage="home" />
    <main className="main home-page" id="main-content">
      <section className="reading-hero" aria-labelledby="hero-title">
        <div>
          <p className="eyebrow">图解 · 思考 · 动手</p>
          <h1 id="hero-title">算法，<br /><span>从看见开始。</span></h1>
          <p className="reading-hero-description">用一幅图理解结构，用一步演示看清过程。<br />从这里，慢慢建立你的算法直觉。</p>
          <div className="actions">
            <Link className="button button-primary" href={firstLesson ? `/zh-CN/lessons/${firstLesson.lessonId}` : '/zh-CN/learn'}>开始阅读 <span aria-hidden="true">→</span></Link>
            <Link className="quiet-link" href="/zh-CN/learn">浏览全部章节 <span aria-hidden="true">↗</span></Link>
          </div>
          <p className="book-meta">{curriculum.length} 个章节 <span>·</span> {courseStats.publishedLessons} 节课程 <span>·</span> Python / C 对照</p>
        </div>
        <HeroIllustration />
      </section>
      <section className="topic-section" aria-labelledby="topics-title">
        <div className="section-heading"><div><p className="section-kicker">打开知识地图</p><h2 id="topics-title">从一个感兴趣的主题开始</h2></div><Link className="text-link" href="/zh-CN/learn">全部 {curriculum.length} 章 <span aria-hidden="true">→</span></Link></div>
        <div className="topic-grid">{topics.map(topic => {
          const available = lessons.some(lesson => lesson.lessonId === topic.lesson);
          return <Link className="topic-card" href={available ? `/zh-CN/lessons/${topic.lesson}` : `/zh-CN/learn#${topic.id}`} key={topic.id}>
            <TopicArt topic={topic.id} /><div><h3>{topic.title}</h3><p>{topic.description}</p></div><span className="topic-arrow" aria-hidden="true">↗</span>
          </Link>;
        })}</div>
      </section>
      <section className="reading-note" aria-labelledby="reading-note-title"><span className="note-icon" aria-hidden="true">01</span><div><h2 id="reading-note-title">第一次接触算法？按章节读就好。</h2><p>先看图，再推演，最后对照代码。每次读懂一个小问题，就是向前一步。</p></div><Link className="text-link" href="/zh-CN/learn">查看学习路线 →</Link></section>
    </main>
    <SiteFooter />
  </>;
}
