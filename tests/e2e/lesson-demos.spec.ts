import { expect, test, type Locator, type Page } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { demoCatalog } from '../../src/lib/demos/catalog';

test.setTimeout(60_000);
const panel = (page: Page) => page.locator('.lesson-demo');
async function open(page: Page, id: string) { await page.goto(`/zh-CN/lessons/${id}`); await expect(panel(page)).toBeVisible(); }
async function finish(button: Locator) {
  for (let i = 0; i < 160 && await button.isEnabled(); i++) await button.click();
  await expect(button).toBeDisabled();
}

for (const [id, demo] of Object.entries(demoCatalog)) {
  test(`课程入口与移动排版：${id}`, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.setViewportSize({width:390,height:844});
    await open(page,id);
    await expect(panel(page).getByRole('heading',{name:demo.title})).toBeVisible();
    const exercises = JSON.parse(readFileSync(new URL(`../../content/zh-CN/lessons/${id}/exercises.json`, import.meta.url), 'utf8')) as unknown[];
    expect(exercises.length).toBeGreaterThanOrEqual(3);
    await expect(page.locator('.exercise')).toHaveCount(exercises.length);
    await page.locator('.code-panel:visible .code-disclosure > summary').click();
    await expect(page.locator('.code-block:visible')).toBeVisible();
    await panel(page).screenshot({path:test.info().outputPath('mobile-demo.png'),style:'.site-header, .skip-link { visibility: hidden !important; }'});
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    expect(overflow).toBe(false);
    expect(errors).toEqual([]);
  });
}

test('复杂度键盘预测重试、输入校验及64次上限', async ({page}) => {
  await open(page,'complexity-basics'); const p = panel(page);
  await p.getByLabel('2倍',{exact:true}).check();
  await p.getByRole('button',{name:'检查预测',exact:true}).press('Enter');
  await expect(p.getByText(/暂时不对，可以重新选择/)).toBeVisible();
  await p.getByLabel('4倍',{exact:true}).check(); await p.getByRole('button',{name:'检查预测',exact:true}).click();
  await expect(p.getByText(/预测正确/)).toBeVisible();
  await p.getByLabel('列表长度 n（1—8）').fill('8');
  await expect(p.getByText('预测正确。',{exact:false})).toHaveCount(0);
  await finish(p.getByRole('button',{name:'下一次访问',exact:true}));
  await expect(p.getByText(/已访问 64 \/ 64/)).toBeVisible();
  await p.getByLabel('列表长度 n（1—8）').fill('9');
  await expect(p.getByRole('alert')).toContainText('1…8');
  await expect(p.getByText(/已访问 64 \/ 64/)).toBeVisible();
  await p.getByRole('button',{name:'上一步',exact:true}).click();
  await expect(p.getByText(/已访问 63 \/ 64/)).toBeVisible();
});

test('回文修改输入、错误预测、回看和空串', async ({page}) => {
  await open(page,'array-string'); const p=panel(page);
  await p.getByRole('button',{name:'abca',exact:true}).click();
  await p.getByRole('button',{name:'比较下一对'}).click();
  await p.getByLabel('b/c，相同',{exact:true}).check();
  await p.getByRole('button',{name:'检查预测',exact:true}).click();
  await expect(p.getByText(/暂时不对/)).toBeVisible();
  await p.getByLabel('b/c，不相同',{exact:true}).check();
  await p.getByRole('button',{name:'检查预测',exact:true}).click();
  await p.getByRole('button',{name:'比较下一对'}).click();
  await expect(p.getByRole('button',{name:'比较下一对'})).toBeDisabled();
  await expect(p.locator('.demo-variables')).toContainText('False');
  await p.getByRole('button',{name:'上一步',exact:true}).click();
  await expect(p.getByText(/预测正确/)).toHaveCount(0);
  await p.getByRole('button',{name:'空字符串',exact:true}).click();
  await expect(p.locator('.demo-variables')).toContainText('True');
  await expect(p.getByRole('button',{name:'比较下一对'})).toBeDisabled();
});

test('正常动画偏好下按钮可持续点击，初始重置清除预测', async ({page}) => {
  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.setViewportSize({width:390,height:844});
  await open(page,'complexity-basics'); const p=panel(page);
  await p.getByLabel('4倍',{exact:true}).check();
  await p.getByRole('button',{name:'检查预测',exact:true}).click();
  await p.getByRole('button',{name:'重置操作',exact:true}).click();
  await expect(p.getByText(/预测正确/)).toHaveCount(0);
  await p.getByLabel('列表长度 n（1—8）').fill('8');
  for(let i=0;i<8;i++) await p.getByRole('button',{name:'下一次访问',exact:true}).click();
  await expect(p.getByText(/已访问 8 \/ 64/)).toBeVisible();
});

test('链表两阶段取消、完成、删除和撤销', async ({page}) => {
  await open(page,'linked-list'); const p=panel(page);
  await p.getByRole('button',{name:'开始操作'}).click();
  await expect(p.getByText(/待处理：新节点 #4/)).toBeVisible();
  await expect(p.getByText(/遍历值：\[10, 20, 30\]/)).toBeVisible();
  await p.getByRole('button',{name:'取消本次操作'}).click();
  await p.getByRole('button',{name:'开始操作'}).click();
  await p.getByRole('button',{name:'完成连接'}).click();
  await expect(p.getByText(/遍历值：\[10, 15, 20, 30\]/)).toBeVisible();
  await p.getByRole('combobox',{name:'选择节点',exact:true}).selectOption('#2');
  await p.getByLabel('链表操作').selectOption('删除选中节点');
  await p.getByRole('button',{name:'开始操作'}).click();
  await expect(p.getByText(/遍历值：\[10, 15, 30\]/)).toBeVisible();
  await p.getByRole('button',{name:'撤销上次操作'}).click();
  await expect(p.getByText(/遍历值：\[10, 15, 20, 30\]/)).toBeVisible();
  await expect(p.getByRole('combobox',{name:'选择节点',exact:true})).toHaveValue('#2');
});

test('栈队列端点、查看与独立对照', async ({page}) => {
  await open(page,'stack-basics'); let p=panel(page);
  await expect(p.getByRole('button',{name:'出栈',exact:true})).toBeDisabled();
  await p.getByRole('button',{name:'载入 1、2、3'}).click();
  await p.getByRole('button',{name:'出栈',exact:true}).click();
  await p.getByRole('button',{name:'出栈',exact:true}).click();
  await p.getByRole('button',{name:'入栈',exact:true}).click();
  await expect(p.locator('.demo-cell strong')).toHaveText(['1','4']);
  await expect(p.getByText(/已弹出记录：\[3, 2\]/)).toBeVisible();
  await p.getByRole('button',{name:'查看栈顶'}).click();
  await p.getByRole('button',{name:'撤销上次操作'}).click();
  await expect(p.locator('.demo-cell strong')).toHaveText(['1']);
  await open(page,'queue-basics'); p=panel(page);
  await p.getByRole('button',{name:'出队',exact:true}).click();
  await p.getByRole('button',{name:'入队',exact:true}).click();
  await expect(p.locator('.demo-cell strong')).toHaveText(['2','3','4']);
  await p.getByRole('button',{name:'相同输入的栈/队列对照'}).click();
  await p.getByRole('button',{name:'各取出一个'}).click();
  await expect(p.getByText(/刚才栈取 3，队列取 1/)).toBeVisible();
  await expect(p.locator('.demo-cell strong')).toHaveText(['2','3','4']);
});

test('排序与二分结束、计数回看、拒绝未排序输入', async ({page}) => {
  await open(page,'bubble-sort'); let p=panel(page);
  await p.getByLabel('不交换',{exact:true}).check(); await p.getByRole('button',{name:'检查预测',exact:true}).click();
  await expect(p.getByText(/暂时不对/)).toBeVisible();
  await finish(p.getByRole('button',{name:'下一次比较 / 轮次事件',exact:true}));
  await expect(p.locator('.demo-cell strong')).toHaveText(['1','2','4','5']);
  await expect(p.locator('.demo-variables')).toContainText('比较次数6');
  await p.getByRole('button',{name:'上一步',exact:true}).click();
  await p.getByRole('button',{name:'下一次比较 / 轮次事件',exact:true}).click();
  await expect(p.locator('.demo-variables')).toContainText('比较次数6');
  await open(page,'insertion-sort'); p=panel(page);
  await finish(p.getByRole('button',{name:'下一步',exact:true}));
  await expect(p.locator('.demo-cell strong')).toHaveText(['1','2','4','5']);
  await open(page,'binary-search'); p=panel(page);
  await p.getByRole('button',{name:'执行本步'}).click();
  await p.getByLabel('数字列表（最多8项）').fill('[3,1]');
  await p.getByRole('button',{name:'应用输入'}).click();
  await expect(p.getByRole('alert')).toContainText('下降');
  await expect(p.locator('.demo-variables')).toContainText('left4');
  await finish(p.getByRole('button',{name:'执行本步'}));
  await expect(p.locator('.demo-variables')).toContainText('返回索引4');
  await p.getByRole('button',{name:'找不到',exact:true}).click();
  await finish(p.getByRole('button',{name:'执行本步'}));
  await expect(p.locator('.demo-variables')).toContainText('返回索引-1');
});

test('递归完整返回与手动归并错误不推进', async ({page}) => {
  await open(page,'recursion-basics'); let p=panel(page);
  for(let i=0;i<4;i++) await p.getByRole('button',{name:'下一步',exact:true}).click();
  await expect(p.locator('.demo-cell strong')).toHaveText(['3','2','1','0']);
  await p.getByRole('button',{name:'下一步',exact:true}).click();
  await expect(p.locator('.demo-cell strong')).toHaveText(['3','2','1']);
  await finish(p.getByRole('button',{name:'下一步',exact:true}));
  await expect(p.locator('.demo-variables')).toContainText('最近返回值6');
  await open(page,'merge-sort'); p=panel(page);
  await p.getByLabel('归并模式').selectOption('只练合并');
  await p.getByRole('button',{name:'取左边',exact:true}).click();
  await p.getByRole('button',{name:'确认取值（左）',exact:true}).click();
  await p.getByRole('button',{name:'取左边',exact:true}).click();
  await p.getByRole('button',{name:'确认取值（左）',exact:true}).click();
  await expect(p.getByRole('alert').filter({hasText:'当前状态保持不变'})).toBeVisible();
  await expect(p.getByText(/合并结果：\[1\]/)).toBeVisible();
  await p.getByRole('button',{name:'按算法执行一步',exact:true}).click();
  await expect(p.getByText(/合并结果：\[1, 2\]/)).toBeVisible();
  await p.getByRole('button',{name:'上一步',exact:true}).click();
  await expect(p.getByText(/合并结果：\[1\]/)).toBeVisible();
});

test('树模式、图双向编辑与搜索对照', async ({page}) => {
  await open(page,'tree-basics'); let p=panel(page);
  await finish(p.getByRole('button',{name:'下一步',exact:true}));
  await expect(p.getByText('访问顺序：[A, B, D, C]',{exact:true})).toBeVisible();
  await p.getByLabel('遍历模式').selectOption('层序');
  await finish(p.getByRole('button',{name:'下一步',exact:true}));
  await expect(p.getByText('访问顺序：[A, B, C, D]',{exact:true})).toBeVisible();
  await open(page,'graph-basics'); p=panel(page);
  await p.getByRole('button',{name:'加边',exact:true}).click();
  await expect(p.getByText(/不重复边数：5/)).toBeVisible();
  await expect(p.getByRole('button',{name:'E → [A]',exact:true})).toBeVisible();
  await p.getByRole('button',{name:'删边',exact:true}).click();
  await p.getByRole('button',{name:'撤销上次操作'}).click();
  await expect(p.getByText(/不重复边数：5/)).toBeVisible();
  await open(page,'graph-bfs'); p=panel(page);
  await p.getByRole('combobox',{name:'目标',exact:true}).selectOption('E');
  await finish(p.getByRole('button',{name:'开始探索 / 下一步'}));
  await expect(p.getByText(/目标 E：从该起点不可达/)).toBeVisible();
  await open(page,'graph-dfs'); p=panel(page);
  await p.getByLabel('观察模式').selectOption('BFS与DFS对照');
  await p.getByLabel('邻居顺序').selectOption('反转各节点邻居顺序');
  await finish(p.getByRole('button',{name:'DFS下一步',exact:true}));
  await expect(p.getByText('访问顺序：[A, C, D, B]',{exact:true})).toBeVisible();
  await expect(p.getByText('访问顺序：[]',{exact:true})).toBeVisible();
  await finish(p.getByRole('button',{name:'BFS下一步',exact:true}));
  await expect(p.getByText('访问顺序：[A, C, B, D]',{exact:true})).toBeVisible();
});

test('正式题目三种输入、提示、阅读记录与面板隔离', async ({page}) => {
  await page.goto('/zh-CN/lessons/python-values');
  await expect.poll(() => page.evaluate(() => {
    const progress = JSON.parse(localStorage.getItem('algo-path:progress:v1') ?? '{}');
    return progress.lessons?.['python-values']?.lastVisitedAt;
  })).toBeTruthy();
  await open(page,'complexity-basics');
  const questions=page.locator('.exercise');
  await questions.nth(0).getByRole('button',{name:'查看提示'}).click();
  await expect(questions.nth(0).getByText(/每个元素增加一次/)).toBeVisible();
  await questions.nth(0).getByRole('textbox').fill('abc');
  await questions.nth(0).getByRole('button',{name:'提交答案'}).click();
  await expect(questions.nth(0).getByRole('status')).toBeVisible();
  await questions.nth(0).getByRole('textbox').fill('5');
  await questions.nth(0).getByRole('button',{name:'提交答案'}).click();
  await expect(questions.nth(0).getByRole('status')).toContainText('回答正确');
  await questions.nth(2).getByLabel('先做 values[1:]').check();
  await questions.nth(2).getByRole('button',{name:'提交答案'}).click();
  await expect(questions.nth(2).getByRole('status')).toContainText('回答正确');
  await panel(page).getByRole('button',{name:'下一次访问'}).click();
  await page.reload();
  await expect(page.getByRole('button',{name:/标记本课|撤销完成/})).toHaveCount(0);
  await expect(panel(page).getByText(/已访问 0 \/ 16/)).toBeVisible();
  const progress=await page.evaluate(() => JSON.parse(localStorage.getItem('algo-path:progress:v1')!));
  expect(progress.lessons['python-values'].lastVisitedAt).toBeTruthy();
  expect(progress.lessons['complexity-basics'].completed).toBe(false);
  expect(Object.keys(progress.lessons['complexity-basics'].exercises)).toHaveLength(2);
  await open(page,'linked-list');
  await page.locator('.exercise').first().getByRole('textbox').fill('[10,15,20,30]');
  await page.locator('.exercise').first().getByRole('button',{name:'提交答案'}).click();
  await expect(page.locator('.exercise').first().getByRole('status')).toContainText('回答正确');
});

test('练习分段解析、修改后清除旧判定且只在提交时计次', async ({page}) => {
  await page.setViewportSize({width:390,height:844});
  await open(page,'complexity-basics');
  const questions=page.locator('.exercise'), value=questions.nth(0), choice=questions.nth(2);
  const records=() => page.evaluate(() => JSON.parse(localStorage.getItem('algo-path:progress:v1')!).lessons['complexity-basics'].exercises);
  await value.getByRole('button',{name:'查看提示'}).click();
  await expect(value.getByRole('button',{name:'查看提示'})).toHaveAttribute('aria-expanded','true');
  await expect(value.getByRole('status')).toHaveCount(0);
  expect(await records()).toEqual({});
  await value.getByRole('textbox').fill('abc');
  await value.getByRole('button',{name:'提交答案'}).click();
  await expect(value.getByRole('status')).toContainText('请输入一个数值');
  await expect(value.locator('.exercise-explanation')).toHaveCount(0);
  expect(await records()).toEqual({});
  await value.getByRole('textbox').fill('5');
  await expect(value.getByRole('status')).toHaveCount(0);
  await value.getByRole('button',{name:'提交答案'}).click();
  await expect(value.getByRole('status')).toContainText('回答正确');
  await expect(value.locator('.exercise-explanation p')).toHaveCount(3);
  await choice.getByRole('radio',{name:'先做 values[1:]'}).check();
  await choice.getByRole('button',{name:'提交答案'}).click();
  const submitted=await records();
  await value.getByRole('textbox').fill('6');
  await expect(value.getByRole('status')).toHaveCount(0);
  await expect(choice.getByRole('status')).toContainText('回答正确');
  await choice.getByRole('radio',{name:'只用索引和 largest'}).check();
  await expect(choice.getByRole('status')).toHaveCount(0);
  expect(await records()).toEqual(submitted);
  await value.getByRole('button',{name:'提交答案'}).click();
  await choice.getByRole('button',{name:'提交答案'}).click();
  await expect(value.getByRole('status')).toContainText('暂时不对');
  await expect(choice.getByRole('status')).toContainText('切片复制的是引用');
  const incorrect=await records();
  expect(incorrect['complexity-basics-01']).toMatchObject({attempts:2,correct:false});
  expect(incorrect['complexity-basics-03']).toMatchObject({attempts:2,correct:false});
  await value.screenshot({path:test.info().outputPath('exercise-feedback-mobile.png'),style:'.site-header, .skip-link { visibility: hidden !important; }'});
  expect(await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)).toBe(false);
  await value.getByRole('textbox').fill('5');
  await value.getByRole('button',{name:'提交答案'}).click();
  await expect(value.getByRole('status')).toContainText('回答正确');
  expect((await records())['complexity-basics-01']).toMatchObject({attempts:3,correct:true});
});

test('发布统计、首尾导航及无脚本静态正文', async ({page,browser}) => {
  await page.goto('/zh-CN');
  await expect(page.locator('.topic-card')).toHaveCount(8);
  await expect(page.locator('.book-meta')).toContainText('96 节课程');
  await expect(page.getByRole('img', {name:/二分查找图解/})).toBeVisible();
  await page.goto('/zh-CN/lessons/algorithm-basics');
  await expect(page.locator('.lesson-pagination a.next')).toHaveAttribute('href','/zh-CN/lessons/complexity-basics');
  await page.goto('/zh-CN/lessons/graph-dfs');
  await expect(page.locator('.lesson-pagination')).not.toContainText('第 19');
  const context=await browser.newContext({javaScriptEnabled:false}); const staticPage=await context.newPage();
  await staticPage.goto('http://127.0.0.1:3011/zh-CN/lessons/graph-bfs');
  await expect(staticPage.locator('.lesson-content table')).toBeVisible();
  await staticPage.locator('.code-panel:visible .code-disclosure > summary').click();
  await expect(staticPage.locator('.code-block:visible')).toBeVisible();
  await expect(staticPage.locator('.code-tabs')).toContainText('Python');
  await expect(staticPage.locator('.code-tabs')).toContainText('C');
  await context.close();
});
