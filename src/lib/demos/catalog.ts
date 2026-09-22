export const demoCatalog = {
  'complexity-basics': { lessonId: 'complexity-basics', title: '复杂度计数实验' },
  'array-string': { lessonId: 'array-string', title: '双指针回文实验' },
  'linked-list': { lessonId: 'linked-list', title: '链表操作台' },
  'stack-basics': { lessonId: 'stack-basics', title: '可操作的栈' },
  'queue-basics': { lessonId: 'queue-basics', title: '排队与栈的对照' },
  'bubble-sort': { lessonId: 'bubble-sort', title: '冒泡排序步进器' },
  'insertion-sort': { lessonId: 'insertion-sort', title: '插入排序与暂存值' },
  'binary-search': { lessonId: 'binary-search', title: '二分查找区间选择' },
  'recursion-basics': { lessonId: 'recursion-basics', title: '调用栈进出实验' },
  'merge-sort': { lessonId: 'merge-sort', title: '分治展开与手动合并' },
  'tree-basics': { lessonId: 'tree-basics', title: '同一棵树的两种遍历' },
  'graph-basics': { lessonId: 'graph-basics', title: '图与邻接表编辑器' },
  'graph-bfs': { lessonId: 'graph-bfs', title: 'BFS 队列与距离实验' },
  'graph-dfs': { lessonId: 'graph-dfs', title: 'DFS 回退与 BFS 对照' },
} as const;
export type DemoId = keyof typeof demoCatalog;
