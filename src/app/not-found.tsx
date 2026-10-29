import Link from 'next/link';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="main">
        <div className="empty">
          <h1>页面没有找到</h1>
          <p>这个课程地址可能不存在，或者尚未发布。</p>
          <Link className="button" href="/zh-CN/learn">← 返回学习路线</Link>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
