import type { ReactNode } from 'react';

/**
 * 教学插图图注容器（教学图解体系 · 方案 v2.2 第 9 章）。
 *
 * 用法一：内联图（children 传手写 SVG / React 图解原语）
 *   <Figure chapter={3} index={1} title="数组内存格" description="下标从 0 开始">…SVG…</Figure>
 * 用法二：静态 SVG 文件（脚本生成或 draw.io 导出，位于 public/figures/<moduleId>/）
 *   <Figure chapter={3} index={2} title="矩阵转置" src="figures/arrays-strings/fig-matrix-and-2d-arrays-01-transpose.svg" />
 *
 * 图注编号按 12 模块的章编号递增（图 1-1、图 1-2……），正文用"如图 X-Y"引用。
 * 视觉规范：颜色只引用 globals.css 设计令牌；SVG viewBox 统一宽 680、响应式缩放。
 */
export function Figure({
  chapter,
  index,
  title,
  description,
  src,
  alt,
  children,
}: {
  chapter: number;
  index: number;
  title: string;
  description?: string;
  src?: string;
  alt?: string;
  children?: ReactNode;
}) {
  const label = `图 ${chapter}-${index}`;
  return (
    <figure className="figure" id={`figure-${chapter}-${index}`}>
      <div className="figure-viewport" role="region" aria-label={`${label} ${title}，可横向滚动查看`} tabIndex={0}>
        {src ? (
          // 静态教学插图来自 public/figures/ 的 SVG 文件，无需 next/image 优化。
          // eslint-disable-next-line @next/next/no-img-element
          <img className="figure-image" src={`/${src}`} alt={alt ?? `${label} ${title}`} loading="lazy" />
        ) : (
          children
        )}
      </div>
      <p className="figure-scroll-hint">左右滑动可查看完整图解</p>
      <figcaption className="figure-caption">
        <strong>{label}</strong>　{title}
        {description ? <span className="figure-description">{description}</span> : null}
      </figcaption>
    </figure>
  );
}
