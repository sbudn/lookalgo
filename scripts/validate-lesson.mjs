// Pure validation shared by the generator and negative-fixture tests.
export function exerciseErrors(exercises) {
  const errors = [], ids = new Set();
  if (!Array.isArray(exercises) || exercises.length < 2) return ['课程至少需要两道练习题。'];
  for (const e of exercises) {
    if (!e || typeof e !== 'object') { errors.push('练习必须是对象。'); continue; }
    for (const field of ['exerciseId','prompt','hint','explanation','knowledgePoint']) if (typeof e[field] !== 'string' || !e[field].trim()) errors.push(`${field} 必须是非空字符串。`);
    if (ids.has(e.exerciseId)) errors.push(`练习 ID 重复：${e.exerciseId}`);
    ids.add(e.exerciseId);
    if (!Number.isSafeInteger(e.revision) || e.revision < 1) errors.push('revision 必须是正整数。');
    if (e.type === 'single-choice') {
      if (!Array.isArray(e.options) || e.options.length < 2) { errors.push('单选至少需要两个选项。'); continue; }
      const optionIds = new Set();
      for (const option of e.options) {
        if (!option || typeof option.id !== 'string' || !option.id.trim() || typeof option.text !== 'string' || !option.text.trim()) errors.push('选项 ID 和文本必须非空。');
        if (optionIds.has(option?.id)) errors.push('选项 ID 必须唯一。');
        optionIds.add(option?.id);
      }
      if (typeof e.answer !== 'string' || !optionIds.has(e.answer)) errors.push('answer 必须命中一个选项。');
    } else if (e.type === 'value') {
      if (e.valueKind === 'number') { if (typeof e.answer !== 'number' || !Number.isFinite(e.answer)) errors.push('数值答案必须有限。'); }
      else if (e.valueKind === 'integer-array') { if (!Array.isArray(e.answer) || e.answer.length > 32 || e.answer.some(n => !Number.isSafeInteger(n))) errors.push('整数数组答案需为最多32项的安全整数数组。'); }
      else errors.push('不支持的 valueKind。');
    } else errors.push('该题型尚无完整可操作界面。');
  }
  return errors;
}

export function referenceErrors({ mdx, meta, registry, catalog }) {
  const errors = [], codeIds = [...mdx.matchAll(/<PythonCode\s+codeId="([^"]+)"\s*\/>/g)].map(m => m[1]);
  for (const id of codeIds) if (!Object.hasOwn(registry,id)) errors.push(`未知 codeId：${id}`);
  if (!codeIds.includes(meta.codeId)) errors.push('正文必须引用本课主 codeId。');
  const demos = [...mdx.matchAll(/<LessonDemo\s+demoId="([^"]+)"\s*\/>/g)].map(m => m[1]);
  const declared = Array.isArray(meta.demoIds) ? meta.demoIds : [];
  for (const id of [...demos,...declared]) if (!Object.hasOwn(catalog,id) || catalog[id].lessonId !== meta.lessonId) errors.push(`demoId 未登记或不属于本课：${id}`);
  if (new Set(declared).size !== declared.length || new Set(demos).size !== demos.length || JSON.stringify([...demos].sort()) !== JSON.stringify([...declared].sort())) errors.push('正文与 meta.demoIds 必须一致且不重复。');
  if (meta.status === 'published' && Object.hasOwn(catalog,meta.lessonId) && !demos.includes(meta.lessonId)) errors.push('新课发布必须包含指定交互。');
  return errors;
}
