import { readFileSync, readdirSync } from 'node:fs';

// 扫描 markdown 正文段中的裸 {}（MDX 会当成 JS 表达式）
const root = 'content/zh-CN/lessons';
let total = 0;
for (const d of readdirSync(root)) {
  let lines;
  try { lines = readFileSync(`${root}/${d}/index.mdx`, 'utf8').split('\n'); } catch { continue; }
  let inFigure = false;
  const hits = [];
  lines.forEach((line, idx) => {
    if (line.includes('<Figure ')) inFigure = true;
    if (!inFigure) {
      // 去掉行内代码后再查花括号
      const stripped = line.replace(/`[^`]*`/g, '');
      const pos = stripped.search(/[{}]/);
      if (pos !== -1) hits.push(`L${idx + 1}: ${stripped.slice(Math.max(0, pos - 30), pos + 40).trim()}`);
    }
    if (line.includes('</Figure>')) inFigure = false;
  });
  if (hits.length) {
    total += hits.length;
    console.log(`=== ${d}`);
    hits.forEach(h => console.log('   ' + h));
  }
}
console.log(total === 0 ? '正文段无裸花括号' : `共 ${total} 处疑似`);
