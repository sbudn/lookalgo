import { readFileSync, readdirSync } from 'node:fs';

// <text> 单行元素内的 {含逗号表达式} 几乎都是把集合记号当正文写了
const root = 'content/zh-CN/lessons';
let total = 0;
for (const d of readdirSync(root)) {
  let lines;
  try { lines = readFileSync(`${root}/${d}/index.mdx`, 'utf8').split('\n'); } catch { continue; }
  const hits = [];
  lines.forEach((line, idx) => {
    if (!line.includes('<text')) return;
    const m = line.match(/>([^<>]*\{[A-Za-z0-9_$.\s]+,[^<>]*\}[^<>]*)</);
    if (m) hits.push(`L${idx + 1}: ${m[1].slice(0, 90)}`);
  });
  if (hits.length) {
    total += hits.length;
    console.log(`=== ${d}`);
    hits.forEach(h => console.log('   ' + h));
  }
}
console.log(total === 0 ? 'SVG text 内无疑似' : `共 ${total} 处疑似`);
