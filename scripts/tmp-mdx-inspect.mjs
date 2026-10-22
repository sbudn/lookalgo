import { readFileSync } from 'node:fs';
import { compile } from '@mdx-js/mdx';

const mdx = readFileSync('content/zh-CN/lessons/polynomial-linked-list/index.mdx', 'utf8');
const js = await compile(mdx, { jsx: true, outputFormat: 'function-body' });
const code = String(js);
const lines = code.split('\n');
console.log(lines.slice(14, 45).map((l, i) => `${i + 15}: ${l}`).join('\n'));
