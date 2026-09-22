import { clone, prediction, type MergeState, type Snapshot } from './trace';

export function mergeSteps(left: number[], right: number[], path = '根'): Snapshot[] {
  const states: Snapshot[] = [], state: MergeState = { left: [...left], right: [...right], i: 0, j: 0, result: [], side: '左', path };
  const add = (message: string) => {
    const done = state.i === left.length && state.j === right.length;
    state.side = state.j >= right.length || (state.i < left.length && left[state.i] <= right[state.j]) ? '左' : '右';
    const both = state.i < left.length && state.j < right.length;
    const reason = both ? `${left[state.i]} ${left[state.i] <= right[state.j] ? '≤' : '>'} ${right[state.j]}，取${state.side}边。相等优先左侧，保留稳定性。` : `一侧耗尽，逐个追加${state.side}侧剩余元素。`;
    states.push({ event: done ? '合并完成' : both ? '选择候选' : '追加剩余元素', message, merge: clone(state), values: [...state.result], done,
      variables: { i: state.i, j: state.j, '当前子问题': path },
      prediction: !done ? prediction('下一项取哪边？', both ? ['取左边', '取右边'] : [`追加${state.side}侧剩余元素`], both ? `取${state.side}边` : `追加${state.side}侧剩余元素`, reason) : undefined });
  };
  add('两侧已经有序，从当前候选中取较小值。');
  while (state.i < left.length || state.j < right.length) {
    const side = state.side, value = side === '左' ? left[state.i++] : right[state.j++];
    state.result.push(value); add(`取${side}侧的 ${value}，追加到 result。`);
  }
  return states;
}

export function mergeSortTrace(input: number[]): Snapshot[] {
  const states: Snapshot[] = [], problems: NonNullable<Snapshot['problems']> = [];
  function visit(values: number[], path: string): number[] {
    const problem = { path, input: [...values], result: undefined as number[] | undefined };
    problems.push(problem);
    states.push({ event: '进入子问题', message: `${path}：处理 [${values}]。`, values: [...values], problems: clone(problems) });
    if (values.length <= 1) {
      problem.result = [...values];
      states.push({ event: '子问题返回', message: `${path}：长度≤1，返回新副本。`, values: [...values], problems: clone(problems) });
      return [...values];
    }
    const mid = Math.floor(values.length / 2);
    states.push({ event: '拆分', message: `${path} 拆成 [${values.slice(0, mid)}] 和 [${values.slice(mid)}]，先处理左边。`, values: [...values], problems: clone(problems) });
    const left = visit(values.slice(0, mid), `${path}·左`), right = visit(values.slice(mid), `${path}·右`);
    const merging = mergeSteps(left, right, path);
    for (const state of merging) states.push({ ...state, done: false, problems: clone(problems) });
    const result = merging.at(-1)!.merge!.result;
    problem.result = [...result];
    states.push({ event: '子问题返回', message: `${path} 返回 [${result}]。`, values: [...result], problems: clone(problems) });
    return result;
  }
  const result = visit(input, '根');
  states.push({ event: '完成', message: `返回新列表 [${result}]，输入保持 [${input}]。`, values: result, problems: clone(problems), done: true });
  return states;
}
