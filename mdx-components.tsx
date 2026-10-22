import type { MDXComponents } from 'mdx/types';
import { PythonCode } from '@/components/python-code';
import { LessonDemo } from '@/components/demos/lesson-demo';
import { Figure } from '@/components/figures/figure';
import { ConceptDiagram } from '@/components/figures/concept-diagram';

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    PythonCode,
    LessonDemo,
    Figure,
    ConceptDiagram,
    ...components,
  };
}
