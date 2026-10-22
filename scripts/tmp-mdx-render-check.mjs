import { readFileSync, readdirSync } from 'node:fs';
import { evaluate } from '@mdx-js/mdx';
import * as jsxRuntime from 'react/jsx-runtime';
import { renderToStaticMarkup } from 'react-dom/server';
import { createElement } from 'react';

const dummy = (props) => createElement('div', null, props?.children);
const components = { Figure: dummy, PythonCode: dummy, LessonDemo: dummy, LessonExercises: dummy };

const root = 'content/zh-CN/lessons';
let bad = 0, ok = 0;
for (const d of readdirSync(root)) {
  let mdx;
  try { mdx = readFileSync(`${root}/${d}/index.mdx`, 'utf8'); } catch { continue; }
  try {
    const { default: MDXContent } = await evaluate(mdx, { ...jsxRuntime, useDynamicImport: false, baseUrl: import.meta.url });
    renderToStaticMarkup(createElement(MDXContent, { components }));
    ok++;
  } catch (e) {
    bad++;
    console.log('✗', d, '—', String(e && e.message || e).split('\n')[0]);
  }
}
console.log(`渲染通过 ${ok}，失败 ${bad}`);
