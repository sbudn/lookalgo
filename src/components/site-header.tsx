import Link from 'next/link';
import Image from 'next/image';
import { lessons } from '@/generated/content';
import { siteName } from '@/lib/site';

export function SiteHeader({ activePage }: { activePage?: 'home' | 'learn' | 'about' } = {}) {
  const firstLesson = lessons[0];
  return (
    <>
      <a className="skip-link" href="#main-content">跳到正文</a>
      <header className="site-header">
        <nav className="nav" aria-label="主导航">
          <Link className="brand" href="/zh-CN">
            <Image className="brand-mark" src="/icon.svg" alt="" width={30} height={30} unoptimized />
            <span>{siteName}</span>
          </Link>
          <div className="nav-links">
            <Link href="/zh-CN" aria-current={activePage === 'home' ? 'page' : undefined}>课程首页</Link>
            <Link href="/zh-CN/learn" aria-current={activePage === 'learn' ? 'page' : undefined}>学习路线</Link>
            <Link href="/zh-CN/about" aria-current={activePage === 'about' ? 'page' : undefined}>关于网站</Link>
          </div>
          <Link className="nav-start" href={firstLesson ? `/zh-CN/lessons/${firstLesson.lessonId}` : '/zh-CN/learn'}>
            从第一课开始 <span aria-hidden="true">→</span>
          </Link>
        </nav>
      </header>
    </>
  );
}
