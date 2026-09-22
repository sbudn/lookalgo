export type Prediction = { question: string; options: string[]; answer: string; reason: string; hint?: string };
export type Graph = Record<string, string[]>;
export type MergeState = { left: number[]; right: number[]; i: number; j: number; result: number[]; side: '左' | '右'; path: string };
export type Frame = { node: string; next: number };
export type Snapshot = {
  event: string;
  message: string;
  values?: (number | string)[];
  marks?: Record<number, string>;
  variables?: Record<string, string | number | boolean>;
  prediction?: Prediction;
  merge?: MergeState;
  problems?: { path: string; input: number[]; result?: number[] }[];
  queue?: string[];
  frames?: Frame[];
  order?: string[];
  discovered?: string[];
  distance?: Record<string, number>;
  edge?: [string, string];
  current?: string;
  done?: boolean;
};

export const MAIN_GRAPH: Graph = { A: ['B', 'C'], B: ['A', 'D'], C: ['A', 'D'], D: ['B', 'C'], E: [] };
export const MAIN_TREE: Graph = { A: ['B', 'C'], B: ['D'], C: [], D: [] };
export const clone = <T,>(value: T): T => structuredClone(value);
export function prediction(question: string, options: string[], answer: string, reason: string): Prediction {
  return { question, options: [...new Set(options)], answer, reason };
}

export function palindromeTrace(text: string): Snapshot[] {
  let left = 0, right = text.length - 1, comparisons = 0;
  const states: Snapshot[] = [];
  const add = (message: string, result?: boolean) => {
    const active = result === undefined;
    states.push({ event: active ? '等待比较' : '完成', message, values: [...text],
      marks: active ? { [left]: 'left', [right]: 'right' } : {},
      variables: { left, right, '比较次数': comparisons, '返回值': result === undefined ? '未产生' : result ? 'True' : 'False' }, done: !active,
      prediction: active ? prediction('下一对字符和比较结论是什么？', [
        `${text[left]}/${text[right]}，相同`, `${text[left]}/${text[right]}，不相同`, '继续比较最外侧，不移动指针',
      ], `${text[left]}/${text[right]}，${text[left] === text[right] ? '相同' : '不相同'}`, `比较索引 ${left} 和 ${right}；两端相同才各向内移动一格。`) : undefined });
  };
  add(left < right ? '先预测两端字符，再执行比较。' : '指针已经相遇或交错，无需读取字符。', left < right ? undefined : true);
  while (left < right) {
    comparisons++;
    const before = `索引 ${left}/${right}：${text[left]}/${text[right]}`;
    if (text[left] !== text[right]) { add(`${before} 不相同，返回 False。`, false); break; }
    left++; right--;
    add(`${before} 相同，指针内移。${left >= right ? '无需继续比较，返回 True。' : ''}`, left >= right ? true : undefined);
  }
  return states;
}

export function bubbleTrace(input: number[]): Snapshot[] {
  const values = [...input], states: Snapshot[] = [];
  let comparisons = 0, swaps = 0;
  const add = (event: string, message: string, end: number, j: number, swapped: boolean, done = false) => {
    const marks: Record<number, string> = {};
    values.forEach((_, i) => { if (done || i > end) marks[i] = '位置已确定'; });
    if (!done && j >= 0) { marks[j] = '待比较'; marks[j + 1] = '待比较'; }
    states.push({ event, message, values: [...values], marks, done,
      variables: { '轮次': input.length - end, end, '待比较索引': j < 0 ? '—' : `${j}, ${j + 1}`, '比较次数': comparisons, '交换次数': swaps, swapped },
      prediction: !done && j >= 0 ? prediction('下一对需要交换吗？', ['交换', '不交换'], values[j] > values[j + 1] ? '交换' : '不交换', `${values[j]} > ${values[j + 1]} ${values[j] > values[j + 1] ? '成立，交换' : '不成立，不交换'}；相等值保留顺序。`) : undefined });
  };
  if (values.length < 2) { add('完成', '零个或一个元素已经有序。', -1, -1, false, true); return states; }
  for (let end = values.length - 1; end > 0; end--) {
    let swapped = false;
    add('本轮开始', '新轮开始，swapped=False；先预测下一次比较。', end, 0, swapped);
    for (let j = 0; j < end; j++) {
      const a = values[j], b = values[j + 1]; comparisons++;
      if (a > b) { [values[j], values[j + 1]] = [b, a]; swapped = true; swaps++; }
      add('比较', `${a} > ${b} ${a > b ? '成立，交换两项' : '不成立，本步不交换'}。`, end, j + 1 < end ? j + 1 : -1, swapped);
    }
    add('本轮结束', swapped ? `索引 ${end} 的位置已确定。` : '整轮没有交换，确认整体有序，提前结束。', end - 1, -1, swapped, !swapped || end === 1);
    if (!swapped) break;
  }
  return states;
}

export function insertionTrace(input: number[]): Snapshot[] {
  const values = [...input], states: Snapshot[] = [];
  const add = (event: string, message: string, i: number, j: number, current: number | null, hole: number | null, done = false, task?: Prediction) => {
    const marks: Record<number, string> = {};
    values.forEach((_, k) => { if (done || k < i) marks[k] = '有序前缀'; });
    if (hole !== null) marks[hole] = '待填位置';
    states.push({ event, message, values: [...values], marks, done, prediction: task,
      variables: { i, j, current: current ?? '未暂存', '待填位置': hole ?? '无' } });
  };
  if (values.length < 2) { add('完成', '空列表或单元素已经有序。', values.length, -1, null, null, true); return states; }
  for (let i = 1; i < values.length; i++) {
    const current = values[i]; let j = i - 1;
    let position = i;
    while (position > 0 && values[position - 1] > current) position--;
    add('本轮开始', `将 ${current} 插入左侧有序前缀；先预测最终位置。`, i, j, null, null, false,
      prediction(`current=${current} 最终插到哪个索引？`, Array.from({ length: i + 1 }, (_, k) => String(k)), String(position), `前缀里严格大于 ${current} 的元素需要右移，插入位置为 ${position}。`));
    add('保存 current', `先保存 current=${current}，避免右移覆盖它。`, i, j, current, i);
    while (j >= 0) {
      add('比较候选', `${values[j]} > ${current} ${values[j] > current ? '成立，下一步右移' : '不成立，停止移动'}。`, i, j, current, j + 1);
      if (values[j] <= current) break;
      values[j + 1] = values[j]; j--;
      add('右移一个元素', `暂存值仍是 ${current}。${j < 0 ? '已到最前端，写入0。' : '空位向左移动。'}`, i, j, current, j + 1);
    }
    values[j + 1] = current;
    add('写回 current', `将 ${current} 写到索引 ${j + 1}。`, i, j, current, null);
    add('本轮完成', `索引 0…${i} 的前缀已经有序。`, i + 1, j, null, null, i === values.length - 1);
  }
  return states;
}

export function binaryTrace(input: number[], target: number): Snapshot[] {
  let left = 0, right = input.length - 1, comparisons = 0;
  const states: Snapshot[] = [];
  const add = (message: string, result?: number) => {
    const done = result !== undefined, mid = Math.floor((left + right) / 2);
    const marks: Record<number, string> = {};
    input.forEach((_, i) => { if (i < left || i > right) marks[i] = '已排除'; });
    if (!done) { marks[left] = 'left'; marks[right] = 'right'; marks[mid] = `${marks[mid] ? marks[mid] + ' / ' : ''}mid`; }
    if (result !== undefined && result >= 0) marks[result] = '找到';
    states.push({ event: done ? '完成' : '比较中点', values: [...input], marks, message, done,
      variables: { left, right, mid: done ? '—' : mid, target, '中点检查次数': comparisons, '返回索引': result ?? '未产生' },
      prediction: !done ? prediction(`中点索引 ${mid}，值 ${input[mid]}；应保留哪里？`, ['保留左半边', '保留右半边', '已经找到'], input[mid] === target ? '已经找到' : input[mid] < target ? '保留右半边' : '保留左半边', input[mid] < target ? `左侧均≤${input[mid]}，无法包含 ${target}；left=mid+1=${mid + 1}。` : input[mid] > target ? `右侧均≥${input[mid]}；right=mid−1=${mid - 1}。` : `值相等，返回索引 ${mid}；不承诺最左匹配。`) : undefined });
  };
  add(input.length ? '闭区间包含两端；输入校验不计入中点检查次数。' : '空列表，没有可比较的位置，返回 −1。', input.length ? undefined : -1);
  while (left <= right) {
    const mid = Math.floor((left + right) / 2); comparisons++;
    if (input[mid] === target) { add(`返回索引 ${mid}，值 ${target}。`, mid); break; }
    const message = input[mid] < target ? `排除索引 ${left}…${mid}，left=${mid + 1}。` : `排除索引 ${mid}…${right}，right=${mid - 1}。`;
    if (input[mid] < target) left = mid + 1; else right = mid - 1;
    add(message + (left > right ? ' 区间为空，返回 −1。' : ''), left > right ? -1 : undefined);
  }
  return states;
}

export function recursionTrace(n: number): Snapshot[] {
  const states: Snapshot[] = [], stack: number[] = [];
  let calls = 0, max = 0, returned: number | null = null;
  const add = (event: string, message: string, task?: Prediction, done = false) => states.push({ event, message, values: [...stack], done, prediction: task,
    marks: Object.fromEntries(stack.map((_, i) => [i, i === stack.length - 1 ? '栈顶' : i === 0 ? '栈底' : '等待子返回'])),
    variables: { '调用次数': calls, '最大帧数': max, '最近返回值': returned ?? '未产生', '等待表达式': stack.map(k => k === 0 ? '返回 0' : `${k} + sum_to(${k - 1})`).join(' → ') || '无' } });
  add('调用前', `待执行 sum_to(${n})。`, prediction('下一步进入哪个调用？', [String(n), String(n + 1)], String(n), `从用户指定的 sum_to(${n}) 开始。`));
  for (let k = n; k >= 0; k--) {
    stack.push(k); calls++; max = Math.max(max, stack.length);
    add('进入调用', `进入 sum_to(${k})；${k ? '等待更小的子调用。' : '命中出口，仍需单独执行返回。'}`,
      k ? prediction('下一步进入哪个调用？', [`sum_to(${k - 1})`, `sum_to(${k})`], `sum_to(${k - 1})`, '参数每次减 1，才能接近基本情况。') : prediction('出口本层返回多少？', ['0', '1', String(n + 1)], '0', 'n=0 的基本情况直接返回 0，上层尚在等待。'));
  }
  returned = 0; stack.pop(); add('出口返回', 'sum_to(0) 返回 0，父帧接收这个结果。', undefined, stack.length === 0);
  while (stack.length) {
    const k = stack.pop()!, child = returned; returned += k;
    add('接收并返回', `sum_to(${k}) 接收 ${child}，计算 ${k}+${child}=${returned} 并返回。`, undefined, stack.length === 0);
  }
  return states;
}
