import type { MDXComponents } from 'mdx/types';
import { PythonCode } from '@/components/python-code';
import { LessonDemo } from '@/components/demos/lesson-demo';

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    PythonCode,
    LessonDemo,
    ...components,
  };
}
