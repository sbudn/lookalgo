import { clone, prediction, type Graph, type Snapshot, type Frame } from './trace';

export function bfsTrace(graph: Graph, start: string): Snapshot[] {
  if (!Object.hasOwn(graph, start)) return [{ event: '完成', message: '起点不存在，返回空结果。', queue: [], order: [], distance: {}, discovered: [], done: true }];
  const queue: string[] = [], order: string[] = [], distance: Record<string, number> = {}, states: Snapshot[] = [];
  const add = (event: string, message: string, current?: string, edge?: [string, string]) => states.push({ event, message, queue: [...queue], order: [...order], distance: { ...distance }, discovered: Object.keys(distance), current, edge });
  add('开始前', `起点 ${start}，尚未发现节点。`);
  queue.push(start); distance[start] = 0; add('发现起点', `${start} 距离为0，标记并入队。`);
  while (queue.length) {
    const node = queue.shift()!; order.push(node); add('出队', `${node} 从队首出队，加入访问顺序。`, node);
    for (const neighbor of graph[node]) {
      add('检查邻接关系', `检查 ${node}→${neighbor}。`, node, [node, neighbor]);
      if (Object.hasOwn(distance, neighbor)) add('跳过', `${neighbor} 已发现（包含队列中等待的节点），不再次入队。`, node, [node, neighbor]);
      else { distance[neighbor] = distance[node] + 1; queue.push(neighbor); add('发现并入队', `${neighbor} 距离=${distance[node]}+1=${distance[neighbor]}；写距离和入队同时完成。`, node, [node, neighbor]); }
    }
  }
  add('完成', '队列为空，已遍历起点可达部分。'); states.at(-1)!.done = true;
  for (let i = 0; i < states.length - 1; i++) {
    const state = states[i], next = states[i + 1];
    if (next.event === '出队') state.prediction = prediction('下一次从队首取出谁？', Object.keys(graph), next.current!, `${next.current} 最早入队；新发现节点排在队尾。`);
    if (state.event === '检查邻接关系') state.prediction = prediction(`遇到 ${state.edge![1]}，接下来怎么做？`, ['再次入队', '跳过'], next.event === '跳过' ? '跳过' : '再次入队', next.message);
  }
  return states;
}

export function dfsTrace(graph: Graph, start: string): Snapshot[] {
  if (!Object.hasOwn(graph, start)) return [{ event: '完成', message: '没有根节点或起点不存在，返回 []。', frames: [], order: [], discovered: [], done: true }];
  const frames: Frame[] = [], order: string[] = [], discovered = new Set<string>(), states: Snapshot[] = [];
  const add = (event: string, message: string, current?: string, edge?: [string, string]) => states.push({ event, message, frames: clone(frames), order: [...order], discovered: [...discovered], current, edge });
  add('开始前', `即将进入 ${start}，访问顺序为空。`);
  function visit(node: string) {
    frames.push({ node, next: 0 }); discovered.add(node); order.push(node); add('进入', `进入 ${node}，立即标记；父帧继续等待。`, node);
    for (let i = 0; i < graph[node].length; i++) {
      const neighbor = graph[node][i]; frames.at(-1)!.next = i + 1;
      add('检查邻居', `${node} 检查第 ${i + 1} 个邻居 ${neighbor}；返回后从下一项继续。`, node, [node, neighbor]);
      if (discovered.has(neighbor)) add('跳过', `${neighbor} 已发现，不重复进入。`, node, [node, neighbor]);
      else visit(neighbor);
    }
    frames.pop(); add('返回', `${node} 返回${frames.length ? `调用它的 ${frames.at(-1)!.node}` : '最外层'}；保留已发现标记。`, frames.at(-1)?.node);
  }
  visit(start); add('完成', '调用栈为空，遍历结束。'); states.at(-1)!.done = true;
  for (let i = 0; i < states.length - 1; i++) {
    const state = states[i], next = states[i + 1];
    if (next.event === '进入') state.prediction = prediction('下一步进入哪个节点？', Object.keys(graph), next.current!, `按当前邻接列表深入第一个未发现邻居 ${next.current}。`);
    if (next.event === '返回') state.prediction = prediction('下一步返回哪一帧？', [...Object.keys(graph), '最外层'], next.current ?? '最外层', next.message);
  }
  return states;
}

export function treeTrace(tree: Graph, mode: '前序' | '层序'): Snapshot[] {
  const states = mode === '前序' ? dfsTrace(tree, Object.keys(tree)[0] ?? '') : bfsTrace(tree, Object.keys(tree)[0] ?? '');
  // Trees have no cycle/shared child; the same event machinery shows the legal preset faithfully.
  for (let i = 0; i < states.length - 1; i++) {
    if (!states[i].prediction) {
      const next = states.slice(i + 1).find(s => s.event === (mode === '前序' ? '进入' : '出队'));
      if (next) states[i].prediction = prediction('下一个访问节点是谁？', Object.keys(tree), next.current!, mode === '前序' ? '前序先完成当前节点的子树，再看后面的兄弟。' : '层序按队列处理，先入队的孩子先访问。');
    }
  }
  return states;
}

export function editEdge(graph: Graph, a: string, b: string, remove: boolean): Graph {
  if (a === b) throw new Error('本课简单图不允许自环，请选择两个不同端点。');
  if (!Object.hasOwn(graph, a) || !Object.hasOwn(graph, b)) throw new Error('请选择存在的节点。');
  const exists = graph[a].includes(b);
  if (!remove && exists) throw new Error('这条边已经存在，不重复添加。');
  if (remove && !exists) throw new Error('这条边不存在，无法删除。');
  const next = clone(graph);
  for (const [from, to] of [[a, b], [b, a]]) next[from] = remove ? next[from].filter(n => n !== to) : [...next[from], to].sort();
  return next;
}
