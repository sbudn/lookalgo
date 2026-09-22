import { describe, expect, it } from 'vitest';
import { isCorrect, parseAnswer } from '@/lib/exercises';
import type { Exercise } from '@/lib/types';

describe('练习答案解析与判定', () => {
  it('解析单选题并判定正确答案', () => {
    const exercise: Exercise = {
      exerciseId: 'choice-01',
      revision: 1,
      type: 'single-choice',
      prompt: '选择 B',
      options: [{ id: 'a', text: 'A' }, { id: 'b', text: 'B' }],
      answer: 'b',
      explanation: 'B 是正确答案。',
      hint: '查看选项。',
      knowledgePoint: 'choice',
    };

    expect(isCorrect(exercise, parseAnswer(exercise, 'b'))).toBe(true);
    expect(() => parseAnswer(exercise, 'unknown')).toThrow('请先选择一个答案。');
  });

  it('解析中文逗号分隔的整数数组', () => {
    const exercise: Exercise = {
      exerciseId: 'array-01',
      revision: 1,
      type: 'value',
      valueKind: 'integer-array',
      prompt: '填写数组',
      answer: [1, 2, 3],
      explanation: '数组正确。',
      hint: '使用方括号。',
      knowledgePoint: 'array',
    };

    expect(parseAnswer(exercise, '[1，2，3]')).toEqual([1, 2, 3]);
    expect(isCorrect(exercise, parseAnswer(exercise, '1, 2, 3'))).toBe(true);
  });
});
