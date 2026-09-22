import Link from 'next/link';
import { lessons } from '@/generated/content';

export function SiteHeader() {
  const firstLesson = lessons[0];
  return (
    <>
      <a className="skip-link" href="#main-content">跳到正文</a>
      <header className="site-header">
        <nav className="nav" aria-label="主导航">
          <Link className="brand" href="/zh-CN">
            <span aria-hidden="true" className="brand-mark">&lt;/&gt;</span>
            <span>algo-path</span>
          </Link>
          <div className="nav-links">
            <Link href="/zh-CN">课程首页</Link>
            <Link href="/zh-CN/learn">学习路线</Link>
          </div>
          <Link className="nav-start" href={firstLesson ? `/zh-CN/lessons/${firstLesson.lessonId}` : '/zh-CN/learn'}>
            从第一课开始 <span aria-hidden="true">→</span>
          </Link>
        </nav>
      </header>
    </>
  );
}
