export type ContainerState = { values: number[]; removed: number[]; returned: number | null; message: string };
export function containerAction(state: ContainerState, mode: 'stack' | 'queue', action: 'add' | 'remove' | 'peek', value?: number): ContainerState {
  if (action === 'add') {
    if (state.values.length >= 8) throw new Error('已达演示上限 8 项。');
    if (!Number.isInteger(value) || value! < -99 || value! > 99) throw new Error('请输入 −99…99 的整数。');
    return { ...state, values: [...state.values, value!], returned: null, message: `${value} 加入${mode === 'stack' ? '栈顶' : '队尾'}。` };
  }
  if (!state.values.length) throw new Error('结构为空，请先添加元素。');
  const index = mode === 'stack' ? state.values.length - 1 : 0, returned = state.values[index];
  return action === 'peek' ? { ...state, returned, message: `查看值 ${returned}，结构没有改变。` } : {
    values: state.values.filter((_, i) => i !== index), removed: [...state.removed, returned], returned, message: `从${mode === 'stack' ? '栈顶' : '队首'}取出 ${returned}。`,
  };
}
export type ListNode = { id: number; value: number };
export type LinkedState = { nodes: ListNode[]; selected: number | null; nextId: number; message: string };
export type PendingInsert = { before: LinkedState; node: ListNode; position: number };
export function prepareInsert(state: LinkedState, value: number, head: boolean): PendingInsert {
  if (state.nodes.length >= 8) throw new Error('已达演示上限 8 个节点。');
  const index = state.nodes.findIndex(n => n.id === state.selected);
  if (!head && index < 0) throw new Error('请先选择有效节点。');
  return { before: structuredClone(state), node: { id: state.nextId, value }, position: head ? 0 : index + 1 };
}
export function commitInsert(pending: PendingInsert): LinkedState {
  const { before, node, position } = pending;
  return { nodes: [...before.nodes.slice(0, position), node, ...before.nodes.slice(position)], selected: node.id, nextId: node.id + 1, message: `${position === 0 ? '更新 head' : '前驱 next 更新'}，新节点 #${node.id} 已接入链表。` };
}
export function deleteSelected(state: LinkedState): LinkedState {
  const index = state.nodes.findIndex(n => n.id === state.selected);
  if (index < 0) throw new Error('请选择待删除节点。');
  return { ...state, nodes: state.nodes.filter((_, i) => i !== index), selected: state.nodes[index + 1]?.id ?? state.nodes[index - 1]?.id ?? null,
    message: `delete_node 的实际前驱参数：${index === 0 ? 'None（删头）' : `节点 #${state.nodes[index - 1].id}`}；绕过节点 #${state.selected}。` };
}
