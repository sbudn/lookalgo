'use client';

import { demoCatalog, type DemoId } from '@/lib/demos/catalog';
import { DemoShell } from './shared';
import { ComplexityDemo, MergeDemo, PalindromeDemo, RecursionDemo, SortSearchDemo } from './sequence-demos';
import { ContainerDemo, LinkedDemo } from './structure-demos';
import { BfsDemo, DfsDemo, GraphEditorDemo, TreeDemo } from './graph-demos';

export const demoComponents = {
  'complexity-basics': ComplexityDemo,
  'array-string': PalindromeDemo,
  'linked-list': LinkedDemo,
  'stack-basics': () => <ContainerDemo mode="stack" />,
  'queue-basics': () => <ContainerDemo mode="queue" />,
  'bubble-sort': () => <SortSearchDemo mode="bubble" />,
  'insertion-sort': () => <SortSearchDemo mode="insertion" />,
  'binary-search': () => <SortSearchDemo mode="binary" />,
  'recursion-basics': RecursionDemo,
  'merge-sort': MergeDemo,
  'tree-basics': TreeDemo,
  'graph-basics': GraphEditorDemo,
  'graph-bfs': BfsDemo,
  'graph-dfs': DfsDemo,
} satisfies Record<DemoId, React.ComponentType>;

export function LessonDemo({ demoId }: { demoId: DemoId }) {
  const Component = demoComponents[demoId];
  return <DemoShell title={demoCatalog[demoId].title}><Component /></DemoShell>;
}
