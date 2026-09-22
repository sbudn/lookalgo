import { expect, test } from '@playwright/test';

test('首页重定向后可进入课程并提交练习', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveURL(/\/zh-CN$/);

  await page.goto('/zh-CN/lessons/python-values');
  await expect(page.getByRole('heading', { name: '变量、数字与列表' })).toBeVisible();

  await page.getByRole('button', { name: '提交答案' }).first().click();
  await expect(page.getByText('请先选择一个答案。')).toBeVisible();
});

test('二级页面提供返回入口，课程预览卡片保持统一底色', async ({ page }) => {
  await page.goto('/zh-CN/learn');
  await expect(page.getByRole('link', { name: '返回课程首页' })).toHaveAttribute('href', '/zh-CN');

  await page.goto('/zh-CN/lessons/python-values');
  await expect(page.getByRole('link', { name: '返回学习路线' })).toHaveAttribute('href', '/zh-CN/learn');

  await page.goto('/zh-CN');
  await expect(page.locator('.module-tile.has-published')).toHaveCount(0);
});
