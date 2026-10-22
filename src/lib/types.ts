export type Locale = 'zh-CN';
import type { DemoId } from './demos/catalog';
export type { DemoId } from './demos/catalog';
export type Lesson = {
  lessonId: string;
  locale: Locale;
  title: string;
  summary: string;
  estimatedMinutes: number;
  objectives: string[];
  codeLanguage: 'python';
  codeId: string;
  demoIds: DemoId[];
  status: 'draft' | 'review' | 'published';
  updatedAt: string;
  moduleId: string;
  order: number;
  prerequisites: string[];
  headings: { id: string; title: string }[];
};
export type CourseModule = { moduleId: string; order: number };
type ExerciseBase = {
  exerciseId: string;
  revision: number;
  prompt: string;
  explanation: string;
  hint: string;
  knowledgePoint: string;
};
export type Exercise = ExerciseBase & (
  | { type: 'single-choice'; options: { id: string; text: string }[]; answer: string }
  | { type: 'sequence'; allowedValues: string[]; answer: string[] }
  | { type: 'value'; valueKind: 'number'; answer: number }
  | { type: 'value'; valueKind: 'integer-array'; answer: number[] }
  | { type: 'order'; options: { id: string; text: string }[]; answer: string[] }
);
export type CodeLanguage = 'python' | 'c' | 'cpp' | 'java' | 'csharp' | 'go' | 'javascript' | 'typescript' | 'swift' | 'dart' | 'rust' | 'kotlin' | 'ruby';
export type CodeExampleSource = { file: string; code: string };
export type CodeExample = { code: string; html: string; anchors: Record<string, number>; file: string; lang: CodeLanguage };
