import type { MDXComponents } from 'mdx/types';
import { PythonCode } from '@/components/python-code';
import { LessonDemo } from '@/components/demos/lesson-demo';
import { Figure } from '@/components/figures/figure';
import { ConceptDiagram } from '@/components/figures/concept-diagram';
import { LinkedListDiagram } from '@/components/figures/linked-list-diagram';
import { StepDiagram } from '@/components/figures/step-diagram';

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    PythonCode,
    LessonDemo,
    Figure,
    ConceptDiagram,
    LinkedListDiagram,
    StepDiagram,
    ...components,
  };
}
