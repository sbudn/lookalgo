import { readFileSync, readdirSync, mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { evaluate } from '@mdx-js/mdx';
import * as jsxRuntime from 'react/jsx-runtime';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { chromium } from 'playwright';
import { Figure } from '../src/components/figures/figure';
import { ConceptDiagram } from '../src/components/figures/concept-diagram';
import { LinkedListDiagram } from '../src/components/figures/linked-list-diagram';
import { StepDiagram } from '../src/components/figures/step-diagram';

// Render every lesson, including drafts, without depending on the Next preview's
// publication filter. Browser font metrics catch errors source checks cannot.
const output = resolve('artifacts/figure-review');
mkdirSync(output, { recursive: true });
const empty = () => null;
const components = { Figure, ConceptDiagram, LinkedListDiagram, StepDiagram, PythonCode: empty, LessonDemo: empty, LessonExercises: empty };
const lessons = readdirSync('content/zh-CN/lessons').sort();
const articles = [];
for (const lesson of lessons) {
  const source = readFileSync(`content/zh-CN/lessons/${lesson}/index.mdx`, 'utf8');
  const { default: Content } = await evaluate(source, { ...jsxRuntime, baseUrl: import.meta.url });
  articles.push(`<article data-lesson="${lesson}">${renderToStaticMarkup(createElement(Content, { components }))}</article>`);
}
const css = readFileSync('src/app/globals.css', 'utf8').replace('@import "tailwindcss";', '');
const html = `<!doctype html><html lang="zh-CN"><meta charset="utf-8"><style>${css}
body { min-width:0; padding:24px; } article { display:contents; }
article > :not(figure) { display:none !important; }
main { display:grid; grid-template-columns:repeat(2,680px); gap:28px; align-items:start; }
figure { margin:0 !important; padding:16px; border:1px solid #e6ece8; }
figure::before { content:attr(data-review-label); display:block; margin-bottom:12px; font:13px sans-serif; color:#74817b; }
</style><main>${articles.join('\n')}</main></html>`;
writeFileSync(resolve(output, 'gallery.html'), html);
const browser = await chromium.launch({ args: [`--log-file=${resolve(output, 'chromium.log')}`] });
try {
  const page = await browser.newPage({ viewport: { width: 1456, height: 1100 }, deviceScaleFactor: 1 });
  await page.setContent(html);
  await page.evaluate(() => document.fonts.ready);
  const report = await page.evaluate(() => {
    const issues: { lesson: string; figure: string; kind: string; detail: string }[] = [];
    const figures = [...document.querySelectorAll<HTMLElement>('figure')];
    for (const [index, figure] of figures.entries()) {
      const lesson = figure.closest('article')!.getAttribute('data-lesson')!;
      const name = figure.querySelector('figcaption')?.textContent?.trim() ?? String(index);
      figure.dataset.reviewLabel = `${index + 1}. ${lesson}`;
      const svg = figure.querySelector('svg');
      if (!svg) continue;
      const bounds = svg.viewBox.baseVal;
      const add = (kind: string, detail: string) => issues.push({ lesson, figure: name, kind, detail });
      const boxes = [...svg.querySelectorAll<SVGGraphicsElement>('text, rect, circle, line, path, polygon, polyline')]
        .filter(el => !el.closest('defs'))
        .map(el => {
          const b = el.getBBox();
          // These lessons use translations for some groups. Convert to the root
          // SVG coordinate space so transformed labels are checked as displayed.
          const m = svg.getCTM()!.inverse().multiply(el.getCTM()!);
          const points = [[b.x,b.y],[b.x+b.width,b.y],[b.x,b.y+b.height],[b.x+b.width,b.y+b.height]]
            .map(([x,y]) => new DOMPoint(x,y).matrixTransform(m));
          const x = Math.min(...points.map(p => p.x)), y = Math.min(...points.map(p => p.y));
          const right = Math.max(...points.map(p => p.x)), bottom = Math.max(...points.map(p => p.y));
          return { el, x, y, right, bottom, m, text: el.textContent ?? '' };
        });
      for (const b of boxes) {
        if (b.x < bounds.x - 1 || b.y < bounds.y - 1 || b.right > bounds.x + bounds.width + 1 || b.bottom > bounds.y + bounds.height + 1) {
          add('clipped', `${b.el.tagName} ${b.text.slice(0,90)} [${[b.x,b.y,b.right,b.bottom].map(Math.round)}] outside ${bounds.width}×${bounds.height}`);
        }
      }
      const texts = boxes.filter(b => b.el.tagName === 'text');
      const shapes = boxes.filter(b => b.el.tagName === 'rect' || b.el.tagName === 'circle');
      const contains = (outer: typeof boxes[number], inner: typeof boxes[number]) => inner.x >= outer.x - 1 && inner.right <= outer.right + 1 && inner.y >= outer.y - 1 && inner.bottom <= outer.bottom + 1;
      for (const [i, a] of texts.entries()) {
        for (const b of texts.slice(i + 1)) {
          if (Math.min(a.right,b.right) - Math.max(a.x,b.x) > 2 && Math.min(a.bottom,b.bottom) - Math.max(a.y,b.y) > 2) {
            add('text-overlap', `${a.text} / ${b.text}`);
          }
        }
        for (const b of shapes) {
          if (Math.min(a.right,b.right) - Math.max(a.x,b.x) > 2 && Math.min(a.bottom,b.bottom) - Math.max(a.y,b.y) > 2) {
            if (!contains(b,a) && getComputedStyle(b.el).fill !== 'none') add('label-over-shape', a.text);
          }
        }
        for (const edge of boxes.filter(b => ['line','path','polyline'].includes(b.el.tagName))) {
          if (edge.el.hasAttribute('data-allow-label-crossing')) continue;
          if (getComputedStyle(edge.el).stroke === 'none') continue;
          // An edge drawn behind a filled node cannot obscure that node's label.
          const covered = shapes.some(shape => contains(shape,a) && getComputedStyle(shape.el).fill !== 'none' && Boolean(edge.el.compareDocumentPosition(shape.el) & Node.DOCUMENT_POSITION_FOLLOWING));
          if (covered) continue;
          const geometry = edge.el as SVGGeometryElement;
          const length = geometry.getTotalLength();
          for (let at = 0; at <= length; at += 2) {
            const p = geometry.getPointAtLength(at).matrixTransform(edge.m);
            if (p.x > a.x + 2 && p.x < a.right - 2 && p.y > a.y + 2 && p.y < a.bottom - 2) {
              add('edge-over-label', a.text);
              break;
            }
          }
        }
      }
      for (const [i,a] of shapes.entries()) {
        for (const b of shapes.slice(i+1)) {
          if (Math.min(a.right,b.right) - Math.max(a.x,b.x) > 3 && Math.min(a.bottom,b.bottom) - Math.max(a.y,b.y) > 3 && !contains(a,b) && !contains(b,a)) {
            add('shape-overlap', `${a.el.tagName} at ${Math.round(a.x)},${Math.round(a.y)} / ${b.el.tagName} at ${Math.round(b.x)},${Math.round(b.y)}`);
          }
        }
      }
    }
    return { lessons: document.querySelectorAll('article').length, figures: figures.length, issues };
  });
  writeFileSync(resolve(output, 'report.json'), JSON.stringify(report, null, 2));
  // A numbered contact sheet preserves a visual record of every figure. Use
  // smaller sheets so every label remains readable during visual review.
  if (process.argv.includes('--screenshots')) {
    const count = await page.locator('figure').count();
    for (let start = 0; start < count; start += 10) {
      await page.evaluate(({ start }) => {
        [...document.querySelectorAll<HTMLElement>('figure')].forEach((el,i) => el.style.display = i >= start && i < start + 10 ? '' : 'none');
      }, { start });
      await page.screenshot({ path: resolve(output, `sheet-${String(start / 10 + 1).padStart(2,'0')}.png`), fullPage: true });
    }
  }
  console.log(`${report.lessons} lessons, ${report.figures} figures, ${report.issues.length} layout issues. Report: ${output}/report.json`);
  for (const issue of report.issues) console.log(`${issue.lesson}: ${issue.kind}: ${issue.detail}`);
  process.exitCode = report.issues.length ? 1 : 0;
} finally {
  await browser.close();
}
