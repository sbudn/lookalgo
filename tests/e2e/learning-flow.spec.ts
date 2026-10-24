import { expect, test } from '@playwright/test';

test('首页重定向后可进入课程并提交练习', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveURL(/\/zh-CN$/);

  await page.goto('/zh-CN/lessons/python-values');
  await expect(page.getByRole('heading', { name: '编程基础：变量、数字与列表（以 Python 为例）' })).toBeVisible();

  await page.getByRole('button', { name: '提交答案' }).first().click();
  await expect(page.getByText('请先选择一个答案。')).toBeVisible();
});

test('章节可以折叠，手机目录不会挤占正文', async ({ page }) => {
  await page.goto('/zh-CN/learn');
  await expect(page.getByRole('link', { name: '返回课程首页' })).toHaveAttribute('href', '/zh-CN');

  await expect(page.locator('.route-chapter')).toHaveCount(15);
  await expect(page.locator('.route-chapter[open]')).toHaveCount(1);
  await page.locator('#linked-lists > summary').click();
  await page.locator('#linked-lists .map-lesson').first().click();
  await expect(page).toHaveURL(/\/lessons\/linked-list$/);
  await expect(page.locator('.concept-diagram')).toBeVisible();
  await expect(page.getByRole('button', { name: /标记本课/ })).toHaveCount(0);

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/zh-CN/lessons/python-values');
  await expect(page.getByRole('link', { name: '返回学习路线' })).toHaveAttribute('href', '/zh-CN/learn');
  await expect(page.getByRole('heading', { level: 1 })).toBeInViewport();
  const toggle = page.getByRole('button', { name: /课程目录/ });
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await toggle.click();
  await expect(page.getByRole('navigation', { name: '课程目录' })).toBeVisible();
  await page.locator('.sidebar-lesson', { hasText: '编程基础：条件与循环' }).click();
  await expect(page).toHaveURL(/\/lessons\/python-control-flow$/);
  await expect(page.getByRole('button', { name: /课程目录/ })).toHaveAttribute('aria-expanded', 'false');
  expect(await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)).toBe(false);

  await page.goto('/zh-CN');
  await expect(page.locator('.topic-card')).toHaveCount(8);
  await page.screenshot({ path: test.info().outputPath('home-mobile.png'), fullPage: true });
});
