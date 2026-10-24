'use client';

import { useEffect, useId, useState, type CSSProperties, type ReactNode } from 'react';
import type { Graph, Prediction, Snapshot } from '@/lib/demos/trace';

export function DemoShell({ title, children }: { title: string; children: ReactNode }) {
  return <section className="lesson-demo" aria-label={title}><div className="demo-heading"><span>动手试一试</span><h3>{title}</h3></div>{children}<p className="demo-note">预测可重试，不计入正式练习；本面板在刷新后重置。</p></section>;
}
export function Button({ children, onClick, disabled = false }: { children: ReactNode; onClick: () => void; disabled?: boolean }) {
  return <button className="button demo-button" type="button" onClick={onClick} disabled={disabled}>{children}</button>;
}
export function Field({ label, value, onChange, type = 'text' }: { label: string; value: string; onChange: (value: string) => void; type?: string }) {
  const id = useId();
  return <label className="demo-field" htmlFor={id}><span>{label}</span><input id={id} type={type} value={value} onChange={event => onChange(event.target.value)} autoComplete="off" /></label>;
}
export function Select({ label, value, options, onChange, disabled = false }: { label: string; value: string; options: string[]; onChange: (value: string) => void; disabled?: boolean }) {
  const id = useId();
  return <label className="demo-field" htmlFor={id}><span>{label}</span><select id={id} value={value} onChange={event => onChange(event.target.value)} disabled={disabled}>{options.map(option => <option key={option}>{option}</option>)}</select></label>;
}
export function ErrorMessage({ error }: { error: string }) { return <div role="alert">{error && <p className="feedback error">{error}</p>}</div>; }
export function PredictionPanel({ task }: { task: Prediction }) {
  const name = useId(), [choice, setChoice] = useState(''), [feedback, setFeedback] = useState(''), [correct, setCorrect] = useState(false), [hint, setHint] = useState(false);
  return <fieldset className="demo-prediction"><legend>先预测：{task.question}</legend><div className="demo-choices">{task.options.map(option => <label key={option}><input type="radio" name={name} checked={choice === option} onChange={() => { setChoice(option); setFeedback(''); }} />{option}</label>)}</div><div className="demo-actions"><Button onClick={() => { setCorrect(choice === task.answer); setFeedback(!choice ? '请先选择一个答案。' : `${choice === task.answer ? '预测正确。' : '暂时不对，可以重新选择。'}${task.reason}`); }}>检查预测</Button><Button onClick={() => setHint(v => !v)}>查看提示</Button><Button onClick={() => { setCorrect(true); setFeedback(`本步结果：${task.answer}。${task.reason}`); }}>查看本步结果</Button></div>{hint && <p>{task.hint ?? task.reason}</p>}<div role="status">{feedback && <p className={`feedback ${correct ? 'correct' : 'incorrect'}`}>{feedback}</p>}</div></fieldset>;
}
export function Cells({ values, marks = {}, onSelect }: { values: (string | number)[]; marks?: Record<number, string>; onSelect?: (index: number) => void }) {
  return <div className="demo-cells" aria-label="当前数据">{values.length ? values.map((value, i) => {
    const body = <><small>索引 {i}</small><strong>{value}</strong><span>{marks[i] ?? ' '}</span></>;
    return onSelect ? <button type="button" className={`demo-cell ${marks[i] ? 'marked' : ''}`} key={i} onClick={() => onSelect(i)} aria-label={`索引 ${i}，值 ${value}`}>{body}</button> : <div className={`demo-cell ${marks[i] ? 'marked' : ''}`} key={i}>{body}</div>;
  }) : <p className="demo-empty">空结构 []</p>}</div>;
}
export function SnapshotView({ state, visual }: { state: Snapshot; visual?: ReactNode }) {
  return <div className="demo-snapshot">
    <p className="demo-event">{state.done ? '✓ 已完成' : state.event}</p>
    {visual ?? (state.values && <Cells values={state.values} marks={state.marks} />)}
    {state.variables && <dl className="demo-variables">{Object.entries(state.variables).map(([key, value]) => <div key={key}><dt>{key}</dt><dd>{String(value)}</dd></div>)}</dl>}
    {state.merge && <div className="demo-merge"><p>左侧候选（i={state.merge.i}）</p><Cells values={state.merge.left} marks={{ [state.merge.i]: '候选' }} /><p>右侧候选（j={state.merge.j}）</p><Cells values={state.merge.right} marks={{ [state.merge.j]: '候选' }} /><p>合并结果：[{state.merge.result.join(', ')}]；上一步取值来源见下方说明。</p></div>}
    {state.problems && <ol className="demo-problems" aria-label="子问题树">{state.problems.map(p => <li key={p.path} style={{ marginLeft: `${(p.path.split('·').length - 1) * 12}px` }}>{p.path}：[{p.input.join(', ')}] → {p.result ? `[${p.result.join(', ')}]` : '待返回'}</li>)}</ol>}
    {state.queue && <p>队列（左首右尾）：[{state.queue.join(', ')}]</p>}
    {state.frames && <div><p>调用栈（左底右顶）：[{state.frames.map(f => f.node).join(', ')}]</p>{state.frames.map(f => <p className="demo-frame" key={f.node}>{f.node}：已检查 {f.next} 个邻居，返回后从下一项继续</p>)}</div>}
    {state.order && <p>访问顺序：[{state.order.join(', ')}]</p>}
    {state.discovered && <p>已发现（返回时保留）：[{state.discovered.join(', ')}]</p>}
    {state.distance && <p>距离：{Object.entries(state.distance).map(([node, distance]) => `${node}:${distance}`).join(' / ') || '尚未产生'}</p>}
    {state.edge && <p>当前连接：{state.edge.join(' → ')}</p>}
    <p role="status" className="demo-message">{state.message}</p>
  </div>;
}
export function TracePlayer({ states, nextLabel = '下一步', label = '', children, manualMerge = false, playback = false, visual }: { states: Snapshot[]; nextLabel?: string; label?: string; children?: (state: Snapshot) => ReactNode; manualMerge?: boolean; playback?: boolean; visual?: (state: Snapshot) => ReactNode }) {
  const timelineId = useId();
  const [index, setIndex] = useState(0), [resetVersion, setResetVersion] = useState(0);
  const [playing, setPlaying] = useState(false), [speed, setSpeed] = useState('1');
  const state = states[index], lastIndex = states.length - 1, delay = 1600 / Number(speed);
  const canPlay = playback && !manualMerge && lastIndex > 0;
  const seek = (next: number) => { setPlaying(false); setIndex(next); };

  useEffect(() => {
    if (!playing || !canPlay || index >= lastIndex) return;
    const timer = window.setTimeout(() => {
      setIndex(index + 1);
      if (index + 1 === lastIndex) setPlaying(false);
    }, delay);
    return () => window.clearTimeout(timer);
  }, [playing, canPlay, index, lastIndex, delay]);

  useEffect(() => {
    if (!playing) return;
    const pauseWhenHidden = () => { if (document.hidden) setPlaying(false); };
    document.addEventListener('visibilitychange', pauseWhenHidden);
    return () => document.removeEventListener('visibilitychange', pauseWhenHidden);
  }, [playing]);

  return <div className="demo-player" aria-label={label || '步骤演示'} style={playback ? { '--demo-step-duration': `${Math.min(440, delay * .4)}ms` } as CSSProperties : undefined}><SnapshotView state={state} visual={visual?.(state)} />{children?.(state)}
    {playback && <div className="demo-playback" aria-label="动画播放控制">
      <button className="button demo-play-toggle" type="button" disabled={!canPlay} aria-pressed={playing} onClick={() => {
        if (index === lastIndex) { setIndex(0); setResetVersion(v => v + 1); }
        setPlaying(!playing);
      }}><span aria-hidden="true">{playing ? 'Ⅱ' : '▶'}</span>{playing ? '暂停' : index === lastIndex && lastIndex > 0 ? '重新播放' : '播放'}</button>
      <label className="demo-speed"><span>播放速度</span><select value={speed} onChange={event => setSpeed(event.target.value)}>{['0.5', '1', '1.5', '2'].map(value => <option value={value} key={value}>{value}×</option>)}</select></label>
      <label className="demo-timeline" htmlFor={timelineId}><span>演示进度 <output aria-hidden="true">{index} / {lastIndex}</output></span><input id={timelineId} type="range" min="0" max={lastIndex} value={index} disabled={!canPlay} onChange={event => seek(Number(event.target.value))} aria-valuetext={`第 ${index} 步，共 ${lastIndex} 步`} /></label>
      <p className="demo-playback-status" role="status">{playing ? '正在播放 · 可随时暂停并预测' : index === lastIndex ? '演示完成' : '已暂停 · 可先预测，再执行本步'}</p>
    </div>}
    {state.prediction && <PredictionPanel key={`${index}-${resetVersion}`} task={state.prediction} />}
    {manualMerge && state.merge && state.prediction && <MergeChoice key={`merge-${index}-${resetVersion}`} state={state} advance={() => seek(index + 1)} />}
    <div className="demo-actions"><Button disabled={index === 0} onClick={() => seek(index - 1)}>{label}上一步</Button><Button disabled={index === lastIndex} onClick={() => seek(index + 1)}>{label}{manualMerge && state.merge && state.prediction ? '按算法执行一步' : nextLabel}</Button><Button onClick={() => { seek(0); setResetVersion(v => v + 1); }}>{label}重置操作</Button></div>
    <p className="demo-note">步骤 {index} / {states.length - 1}{states[index + 1] ? ` · 下一事件：${states[index + 1].event}` : ' · 没有下一步'}</p>
  </div>;
}
function MergeChoice({ state, advance }: { state: Snapshot; advance: () => void }) {
  const [side, setSide] = useState(''), [error, setError] = useState('');
  const m = state.merge!, both = m.i < m.left.length && m.j < m.right.length;
  return <div><div className="demo-actions">{both ? <><Button onClick={() => { setSide('左'); setError(''); }}>取左边</Button><Button onClick={() => { setSide('右'); setError(''); }}>取右边</Button><Button onClick={() => { if (side === m.side) advance(); else setError(!side ? '请先选一侧。' : state.prediction!.reason + ' 当前状态保持不变。'); }}>确认取值{side && `（${side}）`}</Button></> : <Button onClick={advance}>追加剩余元素</Button>}</div><ErrorMessage error={error} /></div>;
}
export function GraphView({ graph, selected, onSelect, state, directed = false, onEdge }: { graph: Graph; selected?: string; onSelect?: (node: string) => void; state?: Snapshot; directed?: boolean; onEdge?: (a: string, b: string) => void }) {
  const ids = Object.keys(graph), markerId = useId().replace(/:/g, '');
  const positions: Record<string, number[]> = {};
  if (directed && ids.length) {
    let layer = [ids[0]], depth = 0;
    while (layer.length) {
      layer.forEach((id, i) => { positions[id] = [360 * (i + 1) / (layer.length + 1),35 + depth * 64]; });
      layer = layer.flatMap(id => graph[id]); depth++;
    }
  } else ids.forEach((id, i) => { positions[id] = ({ A:[135,35], B:[60,110], C:[210,110], D:[135,185], E:[310,45] } as Record<string,number[]>)[id] ?? [40 + i * 60,100]; });
  return <div className="demo-graph"><svg viewBox="0 0 360 275" role="img" aria-label={directed ? '树的父子连接图，详细关系见下方列表' : '无向图，详细邻接关系见下方列表'}>
    <defs><marker id={markerId} markerWidth="8" markerHeight="8" refX="18" refY="3" orient="auto"><path d="M0,0 L0,6 L6,3 z" fill="currentColor" /></marker></defs>
    {ids.flatMap(a => graph[a].filter(b => directed || a < b).map(b => { const [x1,y1] = positions[a], [x2,y2] = positions[b]; return <g key={`${a}-${b}`} onClick={() => onEdge?.(a,b)}><line x1={x1} y1={y1} x2={x2} y2={y2} stroke="currentColor" strokeWidth="2" markerEnd={directed ? `url(#${markerId})` : undefined} /><line x1={x1} y1={y1} x2={x2} y2={y2} stroke="transparent" strokeWidth="18" /></g>; }))}
    {ids.map(id => { const [x,y] = positions[id]; return <g key={id} onClick={() => onSelect?.(id)}><circle cx={x} cy={y} r="23" fill={id === selected || id === state?.current ? '#f8d59f' : '#e4f1eb'} stroke="#14736f" strokeWidth="2" /><text x={x} y={y + 5} textAnchor="middle" fill="#17323a">{id}</text><text x={x} y={y + 39} textAnchor="middle" fontSize="10">{state?.current === id ? '当前处理' : state?.queue?.includes(id) ? '已发现·排队' : state?.order?.includes(id) ? '已访问' : ' '}</text></g>; })}
    {!ids.length && <text x="180" y="100" textAnchor="middle">没有根节点 / 无节点</text>}
  </svg><div className="demo-adjacency">{ids.map(id => <button type="button" key={id} onClick={() => onSelect?.(id)} aria-pressed={selected === id}>{id} → [{graph[id].join(', ')}]</button>)}</div></div>;
}
