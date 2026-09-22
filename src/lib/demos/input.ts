export function integer(raw: string, min = -99, max = 99): number {
  if (!/^[+-]?\d+$/.test(raw.trim())) throw new Error(`请输入 ${min}…${max} 的整数。`);
  const n = Number(raw);
  if (!Number.isSafeInteger(n) || n < min || n > max) throw new Error(`请输入 ${min}…${max} 的整数。`);
  return n;
}

export function numberList(raw: string, sorted = false): number[] {
  let value = raw.trim();
  if (!value) throw new Error('请输入列表，空列表请填 []。');
  if (value.startsWith('[') && value.endsWith(']')) value = value.slice(1, -1).trim();
  else if (value.includes('[') || value.includes(']')) throw new Error('方括号必须成对出现。');
  const parts = value ? value.split(/[,，]/) : [];
  if (parts.length > 8) throw new Error('最多输入 8 个整数，请缩短列表。');
  const values = parts.map((part, i) => {
    try { return integer(part); } catch { throw new Error(`第 ${i + 1} 项必须是 −99…99 的整数。`); }
  });
  if (sorted) values.forEach((n, i) => {
    if (i && n < values[i - 1]) throw new Error(`索引 ${i - 1}→${i} 出现下降；输入需非降序。`);
  });
  return values;
}

export function palindromeInput(raw: string): string {
  if (!/^[a-zA-Z0-9]{0,12}$/.test(raw)) throw new Error('请输入 0—12 个英文字母或数字，大小写参与比较。');
  return raw;
}
