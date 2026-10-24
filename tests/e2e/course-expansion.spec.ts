import { expect, test } from '@playwright/test';
import { readFileSync } from 'node:fs';

const newLessons = ['space-complexity','data-structure-basics','algorithm-correctness','graph-representations','two-pointers','sliding-window','prefix-sums','difference-array','binary-search-boundaries','counting-sort','bucket-sort','string-matching-basics','kmp','union-find','dp-grid','knapsack-01','longest-common-subsequence','astar-search','bellman-ford','trie','red-black-tree','b-tree','bplus-tree'];

test('23 节新增课在移动端可阅读、切换代码并提交练习', async ({ page }) => {
  test.setTimeout(120_000);
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.setViewportSize({ width: 390, height: 844 });
  for (const id of newLessons) {
    const root = new URL(`../../content/zh-CN/lessons/${id}/`, import.meta.url);
    const meta = JSON.parse(readFileSync(new URL('meta.json', root), 'utf8'));
    const exercises = JSON.parse(readFileSync(new URL('exercises.json', root), 'utf8'));
    await page.goto(`/zh-CN/lessons/${id}`);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(meta.title);
    await expect(page.locator('.figure')).toHaveCount(2);
    await expect(page.locator('.exercise')).toHaveCount(exercises.length);
    await page.locator('.code-panel:visible .code-disclosure > summary').click();
    await expect(page.locator('.code-block:visible')).toBeVisible();
    await page.locator('.code-tabs label').filter({ hasText: /^C$/ }).click();
    await page.locator('.code-panel:visible .code-disclosure > summary').click();
    await expect(page.locator('.code-block:visible')).toBeVisible();
    await expect(page.locator('.code-panel:visible')).toContainText('#include');
    const choice = exercises.find((e: { type: string }) => e.type === 'single-choice');
    const exercise = page.locator('.exercise').filter({ hasText: choice.prompt });
    await exercise.locator(`input[value="${choice.answer}"]`).check();
    await exercise.getByRole('button', { name: '提交答案' }).click();
    await expect(exercise.getByText('回答正确。', { exact: true })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), id).toBe(false);
  }
  expect(errors).toEqual([]);
});

test('15 章复习与三个综合练习可从学习路线进入', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/zh-CN/learn');
  await expect(page.getByRole('link', { name: '本章复习与自测 →', includeHidden: true })).toHaveCount(15);
  await page.getByRole('link', { name: '本章复习与自测 →' }).first().click();
  await expect(page.locator('.review-chapter')).toHaveCount(15);
  await expect(page.locator('.review-project')).toHaveCount(3);
  await page.locator('#algorithm-thinking .review-answer > summary').click();
  await expect(page.locator('#algorithm-thinking .review-answer')).toContainText('O(n)，不是 O(n²)');
  await page.locator('#text-search .review-links a').first().click();
  await expect(page).toHaveURL(/\/lessons\/string-matching-basics$/);
  await page.goto('/zh-CN/review');
  expect(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)).toBe(false);
  await page.screenshot({ path: test.info().outputPath('review-mobile.png') });
});
