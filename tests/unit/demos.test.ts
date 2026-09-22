import { describe, expect, it } from 'vitest';
import { integer, numberList, palindromeInput } from '@/lib/demos/input';
import { binaryTrace, bubbleTrace, clone, insertionTrace, MAIN_GRAPH, MAIN_TREE, palindromeTrace, recursionTrace } from '@/lib/demos/trace';
import { mergeSortTrace, mergeSteps } from '@/lib/demos/merge';
import { bfsTrace, dfsTrace, editEdge, treeTrace } from '@/lib/demos/graphs';
import { commitInsert, containerAction, deleteSelected, prepareInsert, type LinkedState } from '@/lib/demos/structures';
import { demoCatalog } from '@/lib/demos/catalog';
import { demoComponents } from '@/components/demos/lesson-demo';

describe('受控输入不会静默纠正或截断', () => {
  it('接受中文逗号、负数、空数组和整数端点', () => {
    expect(numberList('[ -99，2,99 ]')).toEqual([-99,2,99]);
    expect(numberList('[]')).toEqual([]);
    expect(integer('0',0,6)).toBe(0);
    expect(palindromeInput('')).toBe('');
  });
  it.each(['','[1,]','[1.2]','[1,100]','1,2,3,4,5,6,7,8,9','[1,2','a'])('拒绝 %s', input => expect(() => numberList(input)).toThrow());
  it('拒绝下降位置与不支持的字符', () => {
    expect(() => numberList('[1,3,2]',true)).toThrow('索引 1→2');
    expect(() => palindromeInput('a b')).toThrow();
    expect(() => integer('3.5',0,6)).toThrow();
  });
});
describe('排序、搜索、递归与合并轨迹', () => {
  it('回文不读取空串；失败停在实际比较对', () => {
    const empty = palindromeTrace('');
    expect(empty).toHaveLength(1);
    expect(empty[0].variables).toMatchObject({ left:0,right:-1,'比较次数':0,'返回值':'True' });
    expect(palindromeTrace('level').at(-1)?.variables).toMatchObject({ '比较次数':2,'返回值':'True' });
    expect(palindromeTrace('abca')[1].prediction?.answer).toBe('b/c，不相同');
    expect(palindromeTrace('Aa').at(-1)?.variables?.['返回值']).toBe('False');
  });
  it('冒泡计数含不交换比较，不含轮次结束', () => {
    const trace = bubbleTrace([5,1,4,2]);
    expect(trace.find(s => s.event === '本轮结束')?.values).toEqual([1,4,2,5]);
    expect(trace.at(-1)?.values).toEqual([1,2,4,5]);
    expect(trace.at(-1)?.variables).toMatchObject({ '比较次数':6,'交换次数':4 });
    expect(bubbleTrace([1,2,3,4]).at(-1)?.variables).toMatchObject({ '比较次数':3,'交换次数':0 });
  });
  it('插入暂存值和空位保持；三轮与正文一致', () => {
    const trace = insertionTrace([5,2,4,1]);
    expect(trace.filter(s => s.event === '本轮完成').map(s => s.values)).toEqual([[2,5,4,1],[2,4,5,1],[1,2,4,5]]);
    expect(trace.find(s => s.event === '右移一个元素')).toMatchObject({ values:[5,5,4,1],variables:{ current:2,j:-1,'待填位置':0 } });
    expect(trace[0].prediction?.answer).toBe('0');
  });
  it.each([[],[3],[4,3,2,1],[-2,3,-2],[1,1,1],[99,-99,0]].map(values => ({values})))('排序保留元素，输入不变 $values', ({values}) => {
    const before = [...values], expected = [...values].sort((a,b) => a-b);
    for (const trace of [bubbleTrace(values),insertionTrace(values),mergeSortTrace(values)]) {
      expect(trace.at(-1)?.values).toEqual(expected);
      expect(trace.at(-1)?.done).toBe(true);
    }
    expect(values).toEqual(before);
  });
  it('二分闭区间找到、未找到与重复值', () => {
    const values = [1,3,5,7,9,11,13];
    expect(binaryTrace(values,9).map(s => s.variables?.['返回索引'])).toEqual(['未产生','未产生','未产生',4]);
    expect(binaryTrace(values,6).at(-1)?.variables).toMatchObject({ left:3,right:2,'返回索引':-1 });
    expect(binaryTrace([],1)[0]).toMatchObject({ done:true,marks:{} });
    expect(binaryTrace([7],7).at(-1)?.variables?.['返回索引']).toBe(0);
    expect(binaryTrace([1,2,2,2,3],2).at(-1)?.variables?.['返回索引']).toBe(2);
  });
  it('递归出口之后仍逐层返回', () => {
    const trace = recursionTrace(3);
    expect(trace.filter(s => s.event === '进入调用')).toHaveLength(4);
    expect(trace.find(s => s.event === '出口返回')?.values).toEqual([3,2,1]);
    expect(trace.filter(s => s.event.includes('返回')).map(s => s.variables?.['最近返回值'])).toEqual([0,1,3,6]);
    expect(trace.at(-1)?.variables).toMatchObject({ '调用次数':4,'最大帧数':4 });
    expect(recursionTrace(0).at(-1)?.variables).toMatchObject({ '调用次数':1,'最近返回值':0 });
  });
  it('合并只消费一侧，等值先左；空侧逐项追加', () => {
    const trace = mergeSteps([1,4],[2,3]);
    expect(trace[1].prediction?.answer).toBe('取右边');
    expect(trace.map(s => s.merge?.result)).toEqual([[],[1],[1,2],[1,2,3],[1,2,3,4]]);
    expect(mergeSteps([2],[2])[0].merge?.side).toBe('左');
    expect(mergeSteps([],[1,2])).toHaveLength(3);
    expect(mergeSteps([],[])[0].done).toBe(true);
  });
  it('快照不共享可变数组，回退不会累计次数', () => {
    const states = bubbleTrace([3,1,2]), saved = clone(states[1]);
    states[0].values![0] = 99;
    expect(states[1]).toEqual(saved);
    const frames = dfsTrace(MAIN_GRAPH,'A');
    const enteredB = frames.find(s => s.event === '进入' && s.current === 'B')!;
    expect(enteredB.frames?.map(f => f.next)).toEqual([1,0]);
  });
});
describe('结构修改与撤销契约', () => {
  it('链表准备阶段不破坏旧连接，完整操作可恢复稳定ID', () => {
    const original: LinkedState = { nodes:[{id:1,value:10},{id:2,value:20},{id:3,value:30}],selected:1,nextId:4,message:'' };
    const pending = prepareInsert(original,15,false);
    expect(original.nodes.map(n => n.value)).toEqual([10,20,30]);
    const inserted = commitInsert(pending);
    expect(inserted.nodes.map(n => n.value)).toEqual([10,15,20,30]);
    expect(deleteSelected({...inserted,selected:2}).nodes.map(n => n.value)).toEqual([10,15,30]);
    expect(pending.before).toEqual(original);
    const single = {...original,nodes:[{id:1,value:10}]};
    expect(deleteSelected(single).nodes).toEqual([]);
    expect(() => prepareInsert({...original,nodes:[],selected:null},2,false)).toThrow();
  });
  it('栈队列取不同端；查看不修改数据或取出记录', () => {
    const initial = { values:[1,2,3],removed:[],returned:null,message:'' };
    const popped = containerAction(containerAction(initial,'stack','remove'),'stack','remove');
    expect(containerAction(popped,'stack','add',4)).toMatchObject({values:[1,4],removed:[3,2]});
    const queued = containerAction(containerAction(initial,'queue','remove'),'queue','add',4);
    expect(queued.values).toEqual([2,3,4]);
    expect(containerAction(queued,'queue','peek')).toMatchObject({values:[2,3,4],removed:[1],returned:2});
    expect(initial.values).toEqual([1,2,3]);
    expect(() => containerAction({...initial,values:[]},'stack','remove')).toThrow();
  });
});
describe('树、图与去重', () => {
  it('树预设得到两种顺序', () => {
    expect(treeTrace(MAIN_TREE,'前序').at(-1)?.order).toEqual(['A','B','D','C']);
    expect(treeTrace(MAIN_TREE,'层序').at(-1)?.order).toEqual(['A','B','C','D']);
    expect(treeTrace({},'前序')[0].done).toBe(true);
  });
  it('加边同时改变两端，不接受自环、重复或不存在的边', () => {
    const added = editEdge(MAIN_GRAPH,'A','E',false);
    expect(added.A).toEqual(['B','C','E']); expect(added.E).toEqual(['A']);
    expect(editEdge(added,'A','E',true)).toEqual(MAIN_GRAPH);
    expect(MAIN_GRAPH.E).toEqual([]);
    expect(() => editEdge(MAIN_GRAPH,'A','A',false)).toThrow();
    expect(() => editEdge(MAIN_GRAPH,'A','B',false)).toThrow();
    expect(() => editEdge(MAIN_GRAPH,'A','E',true)).toThrow();
  });
  it('BFS发现与入队原子化，共享邻居D只入队一次', () => {
    const states = bfsTrace(MAIN_GRAPH,'A');
    expect(states.at(-1)).toMatchObject({order:['A','B','C','D'],distance:{A:0,B:1,C:1,D:2}});
    expect(states.filter(s => s.event === '发现并入队' && s.edge?.[1] === 'D')).toHaveLength(1);
    for (const state of states) {
      expect(new Set(state.queue).size).toBe(state.queue?.length);
      expect(Object.keys(state.distance!)).toEqual(expect.arrayContaining(state.queue!));
    }
    expect(states.find(s => s.event === '检查邻接关系' && s.edge?.join('') === 'CD')?.prediction?.answer).toBe('跳过');
  });
  it('DFS返回C仍保留标记，逆序仅改变顺序', () => {
    const states = dfsTrace(MAIN_GRAPH,'A');
    expect(states.at(-1)?.order).toEqual(['A','B','D','C']);
    const returned = states.find(s => s.event === '返回' && s.message.startsWith('C'))!;
    expect(returned.frames?.map(f => f.node)).toEqual(['A','B','D']);
    expect(returned.discovered).toContain('C');
    const reversed = Object.fromEntries(Object.entries(MAIN_GRAPH).map(([k,v]) => [k,[...v].reverse()]));
    expect(dfsTrace(reversed,'A').at(-1)?.order).toEqual(['A','C','D','B']);
    expect(bfsTrace(reversed,'A').at(-1)?.order).toEqual(['A','C','B','D']);
    expect(bfsTrace(reversed,'A').at(-1)?.distance?.D).toBe(2);
  });
  it('孤立起点与不存在起点不同，两种遍历可达集合一致', () => {
    for (const trace of [bfsTrace,dfsTrace]) {
      expect(trace(MAIN_GRAPH,'E').at(-1)?.order).toEqual(['E']);
      expect(trace(MAIN_GRAPH,'X').at(-1)?.order).toEqual([]);
      expect(trace({},'A')[0].done).toBe(true);
    }
    for (const start of Object.keys(MAIN_GRAPH)) expect(new Set(bfsTrace(MAIN_GRAPH,start).at(-1)?.order)).toEqual(new Set(dfsTrace(MAIN_GRAPH,start).at(-1)?.order));
  });
  it('目录与真实组件映射相同', () => {
    expect(Object.keys(demoComponents).sort()).toEqual(Object.keys(demoCatalog).sort());
    expect(Object.values(demoComponents).every(component => typeof component === 'function')).toBe(true);
  });
});
