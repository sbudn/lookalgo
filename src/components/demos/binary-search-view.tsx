'use client';

import { useEffect, useId, useRef } from 'react';
import type { Snapshot } from '@/lib/demos/trace';

const spacing = 72;
const center = (index: number) => 112 + index * spacing;

export function BinarySearchView({ state }: { state: Snapshot }) {
  const id = useId(), canvas = useRef<HTMLDivElement>(null);
  const values = state.values ?? [], variables = state.variables ?? {};
  const left = Number(variables.left), right = Number(variables.right), target = Number(variables.target);
  const result = typeof variables['返回索引'] === 'number' ? variables['返回索引'] : null;
  const found = result !== null && result >= 0;
  const mid = typeof variables.mid === 'number' ? variables.mid : found ? result : Math.floor((left + right) / 2);
  const empty = left > right, count = Math.max(0, right - left + 1);
  const width = 152 + values.length * spacing;
  const coincident = left === right;

  useEffect(() => {
    const element = canvas.current;
    if (!element || element.scrollWidth <= element.clientWidth) return;
    const focusIndex = Math.max(0, Math.min(values.length - 1, mid));
    const svg = element.querySelector('svg');
    if (!svg) return;
    const scale = svg.getBoundingClientRect().width / width;
    element.scrollTo({ left: Math.max(0, center(focusIndex) * scale - element.clientWidth / 2), behavior: 'instant' });
  }, [mid, values.length, width]);

  const description = values.length === 0
    ? '列表为空，没有可比较的元素，返回 −1。'
    : found ? `在索引 ${result} 找到目标 ${target}。`
    : empty ? `left=${left}，right=${right}，区间为空，返回 −1。`
    : `候选闭区间 [${left}, ${right}]，剩余 ${count} 项。中点索引 ${mid}，值 ${values[mid]}，目标 ${target}。`;

  return <div className="binary-visual">
    <div className="binary-visual-heading"><span>二分查找 · 每次缩小候选区间</span><span className="binary-target">目标 <strong>{target}</strong></span></div>
    {values.length === 0 ? <div className="binary-empty" role="img" aria-label={description}><span aria-hidden="true">∅</span><strong>空列表</strong><span>没有可比较的位置，返回 −1</span></div> : <div className="binary-canvas" ref={canvas} tabIndex={0} role="region" aria-label="二分查找动画，窄屏可左右滑动">
      <svg viewBox={`0 0 ${width} 258`} style={{ minWidth: Math.max(320, width * .85) }} role="img" aria-labelledby={`${id}-title ${id}-description`}>
        <title id={`${id}-title`}>二分查找动态演示</title><desc id={`${id}-description`}>{description} 列表：[{values.join(', ')}]。淡色元素已排除。</desc>
        <rect className="binary-range" y="86" height="84" rx="14" style={{ x: center(left) - 33, width: empty ? 0 : (count - 1) * spacing + 66, opacity: empty ? 0 : 1 }} />
        {values.map((value, index) => {
          const status = found && index === result ? 'found' : index < left || index > right ? 'excluded' : !state.done && index === mid ? 'mid' : 'candidate';
          return <g className={`binary-cell binary-cell-${status}`} data-index={index} data-state={status} key={index}>
            <rect className="binary-cell-box" x={center(index) - 28} y="96" width="56" height="62" rx="10" />
            <text className="binary-value" x={center(index)} y="134" textAnchor="middle">{value}</text>
            <text className="binary-index" x={center(index)} y="184" textAnchor="middle">{index}</text>
            {status === 'found' && <text className="binary-found-label" x={center(index)} y="78" textAnchor="middle">✓ 找到</text>}
          </g>;
        })}
        {empty && (left >= values.length || right < 0) && <g className="binary-sentinel"><rect x={center(left >= values.length ? left : right) - 28} y="96" width="56" height="62" rx="10" /><text x={center(left >= values.length ? left : right)} y="134" textAnchor="middle">∅</text></g>}
        <g className="binary-pointer binary-pointer-mid" style={{ transform: `translate(${center(mid)}px, 40px)`, opacity: state.done ? 0 : 1 }}>
          <rect x="-25" y="-14" width="50" height="28" rx="8" /><text y="5" textAnchor="middle">mid</text><path d="M0,20 V44 M-4,39 L0,44 L4,39" />
        </g>
        {(['left', 'right'] as const).map(name => {
          const offset = coincident ? name === 'left' ? -25 : 25 : 0;
          const position = name === 'left' ? left : right;
          const tip = coincident ? name === 'left' ? 17 : -17 : 0;
          return <g key={name} className={`binary-pointer binary-pointer-${name}`} style={{ transform: `translate(${center(position) + offset}px, 218px)` }}>
            <path d={`M0,-6 V-16 L${tip},-25 M${tip - 4},-20 L${tip},-25 L${tip + 4},-20`} /><rect x="-23" width="46" height="27" rx="8" /><text y="18" textAnchor="middle">{name}</text>
          </g>;
        })}
      </svg>
    </div>}
    <div className="binary-summary" data-result={found ? 'found' : empty ? 'not-found' : 'searching'}><strong>{found ? `✓ 找到：索引 ${result}` : empty ? '候选区间为空' : `候选区间 [${left}, ${right}]`}</strong><span>{found ? `值 ${target} · 检查 ${variables['中点检查次数']} 次` : empty ? '返回 −1' : `${count} 项候选 · 中点值 ${values[mid]} ${Number(values[mid]) === target ? '=' : Number(values[mid]) < target ? '<' : '>'} ${target}`}</span></div>
    <div className="binary-legend"><span><i className="binary-legend-candidate" />候选区间</span><span><i className="binary-legend-mid" />当前中点</span><span><i className="binary-legend-excluded" />已排除</span></div>
    <p className="demo-note binary-scroll-note">窄屏可左右滑动查看完整列表；指针移动时会跟随当前中点。</p>
  </div>;
}
