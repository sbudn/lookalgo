import type { Exercise } from './types';

export type Answer = string | string[] | number | number[];
export function parseAnswer(exercise: Exercise, raw: string | string[]): Answer {
  if (exercise.type === 'single-choice') {
    if (typeof raw !== 'string' || !exercise.options.some(option => option.id === raw)) throw new Error('请先选择一个答案。');
    return raw;
  }
  if (exercise.type === 'order') {
    if (!Array.isArray(raw) || raw.length !== exercise.options.length || new Set(raw).size !== raw.length || raw.some(id => !exercise.options.some(option => option.id === id))) throw new Error('请将所有步骤各排列一次。');
    return raw;
  }
  if (typeof raw !== 'string' || !raw.trim()) throw new Error('请先填写答案。');
  if (exercise.type === 'sequence') {
    const values = raw.trim().toUpperCase().split(/[\s,，→]+/);
    if (values.some(value => !exercise.allowedValues.includes(value))) throw new Error(`请填写节点标识，用逗号分隔：${exercise.allowedValues.join('、')}。`);
    return values;
  }
  const trimmed = raw.trim();
  if (exercise.valueKind === 'number') {
    if (!/^-?\d+(\.\d+)?$/.test(trimmed) || !Number.isFinite(Number(trimmed))) throw new Error('请输入一个数值，不要输入表达式。');
    return Number(trimmed);
  }
  const body = trimmed.replaceAll('，', ',');
  let values: unknown;
  try { values = JSON.parse(body.startsWith('[') ? body : `[${body}]`); } catch { throw new Error('请按 [1, 2, 3] 的格式填写整数数组。'); }
  if (!Array.isArray(values) || values.length > 32 || values.some(value => !Number.isSafeInteger(value))) throw new Error('答案应为最多 32 项的整数数组。');
  return values as number[];
}
export function isCorrect(exercise: Exercise, answer: Answer): boolean {
  return JSON.stringify(exercise.answer) === JSON.stringify(answer);
}
