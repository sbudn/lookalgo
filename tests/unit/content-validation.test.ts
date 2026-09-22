import { expect, it } from 'vitest';
import { exerciseErrors, referenceErrors } from '../../scripts/validate-lesson.mjs';
const question = { exerciseId:'lesson-01',revision:1,type:'single-choice',prompt:'选择正确答案',hint:'查看规则',explanation:'解释答案',knowledgePoint:'rule',options:[{id:'a',text:'一'},{id:'b',text:'二'}],answer:'a' };
const second = { ...question,exerciseId:'lesson-02' };
it('拒绝实际内容错误：答案未命中、空解释和重复选项', () => {
  expect(exerciseErrors([question,second])).toEqual([]);
  expect(exerciseErrors([{...question,answer:'c'},second]).join()).toContain('命中');
  expect(exerciseErrors([{...question,explanation:''},second]).join()).toContain('explanation');
  expect(exerciseErrors([{...question,options:[question.options[0],question.options[0]]},second]).join()).toContain('唯一');
  expect(exerciseErrors([{...question,type:'value',valueKind:'integer-array',answer:[1,1.5]},second]).join()).toContain('整数数组');
});
it('每个正文源码引用和演示绑定都需要校验', () => {
  const base = { mdx:'<PythonCode codeId="known" />\n<LessonDemo demoId="lesson" />',meta:{lessonId:'lesson',codeId:'known',demoIds:['lesson'],status:'published'},registry:{known:'known.py'},catalog:{lesson:{lessonId:'lesson'}} };
  expect(referenceErrors(base)).toEqual([]);
  expect(referenceErrors({...base,mdx:base.mdx+'\n<PythonCode codeId="unknown" />'}).join()).toContain('未知 codeId');
  expect(referenceErrors({...base,mdx:'<PythonCode codeId="known" />'}).join()).toContain('指定交互');
  expect(referenceErrors({...base,meta:{...base.meta,lessonId:'another'}}).join()).toContain('不属于本课');
});
