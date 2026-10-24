'use client';

import { useState } from 'react';
import { integer, numberList, palindromeInput } from '@/lib/demos/input';
import { binaryTrace, bubbleTrace, insertionTrace, palindromeTrace, prediction, recursionTrace } from '@/lib/demos/trace';
import { mergeSortTrace, mergeSteps } from '@/lib/demos/merge';
import { Button, Cells, ErrorMessage, Field, PredictionPanel, Select, TracePlayer } from './shared';
import { BinarySearchView } from './binary-search-view';

export function ComplexityDemo() {
  const [n, setN] = useState(4), [raw, setRaw] = useState('4'), [rule, setRule] = useState('枚举有序位置对'), [step, setStep] = useState(0), [error, setError] = useState(''), [version, setVersion] = useState(0);
  const total = rule === '读取固定有效位置' ? 1 : rule === '完整遍历一次' ? n : n * n;
  const apply = (value: string) => { setRaw(value); try { setN(integer(value, 1, 8)); setStep(0); setVersion(v => v + 1); setError(''); } catch(e) { setError((e as Error).message); } };
  return <><p>调整 n，比较相同刻度下的精确次数；选择规则后逐次访问。</p><div className="demo-inputs"><Field label="列表长度 n（1—8）" value={raw} onChange={apply} /><label className="demo-field">拖动调整 n<input aria-label="拖动调整 n" type="range" min="1" max="8" value={n} onChange={e => apply(e.target.value)} /></label><Select label="操作规则" value={rule} options={['读取固定有效位置', '完整遍历一次', '枚举有序位置对']} onChange={v => { setRule(v); setStep(0); }} /></div><ErrorMessage error={error} />
    <div className="demo-bars">{[1, n, n * n].map((count, i) => <div key={i}><span>{['O(1)', 'O(n)', 'O(n²)'][i]}：{count} 次</span><div style={{ width: `${count / 64 * 100}%` }} /></div>)}</div>
    <p>当前 n={n}；已访问 {step} / {total} 次{step ? `；i=${rule === '枚举有序位置对' ? Math.floor((step - 1) / n) : step - 1}${rule === '枚举有序位置对' ? `，j=${(step - 1) % n}` : ''}` : '；尚未访问'}。</p>
    <div className="demo-grid" style={{ gridTemplateColumns: `repeat(${rule === '枚举有序位置对' ? n : total}, minmax(32px, 1fr))` }}>{Array.from({ length: total }, (_, i) => <span className={i < step ? 'visited' : ''} key={i}>{i < step ? '✓ ' : ''}{rule === '枚举有序位置对' ? `${Math.floor(i / n)},${i % n}` : i}</span>)}</div>
    <PredictionPanel key={`${n}-${rule}-${step}-${version}`} task={prediction('n 从4变8，双层循环次数变为几倍？', ['2倍', '4倍', '8倍'], '4倍', '外层翻倍，每轮内层也翻倍：2×2=4；16→64。可把 n 改为8核对。')} />
    <div className="demo-actions"><Button disabled={!step} onClick={() => setStep(step - 1)}>上一步</Button><Button disabled={step === total} onClick={() => setStep(step + 1)}>下一次访问</Button><Button onClick={() => { setStep(0); setVersion(v => v + 1); }}>重置操作</Button><Button onClick={() => { apply('4'); setRule('枚举有序位置对'); }}>恢复本课示例</Button></div>{step === total && <p role="status">已完成，没有下一次访问。</p>}</>;
}

export function PalindromeDemo() {
  const [raw, setRaw] = useState('level'), [applied, setApplied] = useState('level'), [version, setVersion] = useState(0), [error, setError] = useState(''), [selected, setSelected] = useState<number | null>(null);
  const apply = (value: string) => { setRaw(value); try { setApplied(palindromeInput(value)); setVersion(v => v + 1); setSelected(null); setError(''); } catch(e) { setError((e as Error).message); } };
  return <><p>先试 abca：第一对相同后，预测第二对再继续。</p><Field label="字符串（0—12个英文字母或数字）" value={raw} onChange={setRaw} /><div className="demo-actions"><Button onClick={() => apply(raw)}>应用字符串</Button>{['level','abca','a',''].map(v => <Button key={v} onClick={() => apply(v)}>{v || '空字符串'}</Button>)}<Button onClick={() => apply('level')}>恢复本课示例</Button></div><ErrorMessage error={error} /><Cells values={[...applied]} onSelect={setSelected} />{selected !== null && <p>选中索引 {selected}，字符 {applied[selected]}；算法指针未改变。</p>}<TracePlayer key={version} states={palindromeTrace(applied)} nextLabel="比较下一对" /></>;
}

type SortMode = 'bubble' | 'insertion' | 'binary';
const DEFAULTS = { bubble: '[5,1,4,2]', insertion: '[5,2,4,1]', binary: '[1,3,5,7,9,11,13]' };
export function SortSearchDemo({ mode }: { mode: SortMode }) {
  const [raw, setRaw] = useState(DEFAULTS[mode]), [targetRaw, setTargetRaw] = useState('9'), [applied, setApplied] = useState(() => ({ values: numberList(DEFAULTS[mode]), target: 9, version: 0 })), [error, setError] = useState('');
  const apply = (text: string, target = targetRaw) => { setRaw(text); setTargetRaw(target); try { const values = numberList(text, mode === 'binary'), parsedTarget = integer(target); setApplied(s => ({ values, target: parsedTarget, version: s.version + 1 })); setError(''); } catch(e) { setError((e as Error).message); } };
  const states = mode === 'bubble' ? bubbleTrace(applied.values) : mode === 'insertion' ? insertionTrace(applied.values) : binaryTrace(applied.values, applied.target);
  return <>
    <p>{mode === 'binary' ? '输入需非降序。可播放动画观察区间收缩，也可暂停后先预测，再执行本步；错误预测不会改变区间。' : '先预测，再执行一步。回看会恢复数组、暂存值和计数。'}</p>
    <div className="demo-inputs"><Field label="数字列表（最多8项）" value={raw} onChange={setRaw} />{mode === 'binary' && <Field label="查找目标" value={targetRaw} onChange={setTargetRaw} />}</div>
    <div className="demo-actions">
      <Button onClick={() => apply(raw)}>应用输入</Button><Button onClick={() => apply('[1,2,3,4]')}>已排序</Button>
      {mode !== 'binary' && <Button onClick={() => apply('[4,3,2,1]')}>逆序</Button>}
      <Button onClick={() => apply('[1,2,2,2,3]', '2')}>重复值</Button><Button onClick={() => apply('[]')}>空列表</Button>
      {mode === 'binary' && <Button onClick={() => apply(DEFAULTS.binary, '6')}>找不到</Button>}
      <Button onClick={() => apply(DEFAULTS[mode], '9')}>恢复本课示例</Button>
    </div>
    <ErrorMessage error={error} />
    <TracePlayer key={applied.version} states={states} playback={mode === 'binary'} visual={mode === 'binary' ? state => <BinarySearchView state={state} /> : undefined} nextLabel={mode === 'binary' ? '执行本步' : mode === 'bubble' ? '下一次比较 / 轮次事件' : '下一步'} />
  </>;
}
export function RecursionDemo() {
  const [raw,setRaw] = useState('3'), [run,setRun] = useState({ n: 3, version: 0 }), [error,setError] = useState('');
  const apply = (value: string) => { setRaw(value); try { const n = integer(value,0,6); setRun(s => ({ n, version: s.version + 1 })); setError(''); } catch(e) { setError((e as Error).message); } };
  return <><p>从调用前开始，观察进入、出口和每一层返回。数据格表示本帧的 n。</p><Field label="递归 n（0—6）" value={raw} onChange={setRaw} /><div className="demo-actions"><Button onClick={() => apply(raw)}>应用输入</Button><Button onClick={() => apply('3')}>恢复本课示例</Button></div><ErrorMessage error={error} /><TracePlayer key={run.version} states={recursionTrace(run.n)} /></>;
}
export function MergeDemo() {
  const [mode,setMode] = useState('完整归并过程'), [raw,setRaw] = useState('[4,1,3,2]'), [left,setLeft] = useState('[1,4]'), [right,setRight] = useState('[2,3]'), [error,setError] = useState(''), [run,setRun] = useState({ values: [4,1,3,2], left: [1,4], right: [2,3], version: 0 });
  const apply = (reset = false) => {
    try {
      const values = reset ? [4,1,3,2] : mode === '完整归并过程' ? numberList(raw) : run.values;
      const l = reset ? [1,4] : mode === '只练合并' ? numberList(left,true) : run.left, r = reset ? [2,3] : mode === '只练合并' ? numberList(right,true) : run.right;
      if (l.length + r.length > 8) throw new Error('左右列表总长度最多8项。');
      setRun(s => ({ values, left:l, right:r, version:s.version + 1 })); setError('');
      if (reset) { setMode('完整归并过程'); setRaw('[4,1,3,2]'); setLeft('[1,4]'); setRight('[2,3]'); }
    } catch(e) { setError((e as Error).message); }
  };
  return <><Select label="归并模式" value={mode} options={['完整归并过程','只练合并']} onChange={v => { setMode(v); setError(''); setRun(s => ({ ...s,version:s.version + 1 })); }} /><p>切换模式开始新运行。合并时可手动取值，选错保持原状态；相等时先取左侧。</p>{mode === '完整归并过程' ? <Field label="完整列表" value={raw} onChange={setRaw} /> : <div className="demo-inputs"><Field label="左侧有序列表" value={left} onChange={setLeft} /><Field label="右侧有序列表" value={right} onChange={setRight} /></div>}<div className="demo-actions"><Button onClick={() => apply()}>应用输入</Button><Button onClick={() => apply(true)}>恢复本课示例</Button></div><ErrorMessage error={error} /><TracePlayer key={run.version} states={mode === '完整归并过程' ? mergeSortTrace(run.values) : mergeSteps(run.left,run.right)} manualMerge /></>;
}
