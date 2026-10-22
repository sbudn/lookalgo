import { expect, test } from '@playwright/test';

// 使用正常动画设置，确保全局 smooth 样式不会影响课程切换的即时定位。
test.use({ reducedMotion: 'no-preference' });

for (const width of [390, 1440]) {
  test(`课程切换回到页首，目录定位当前课：${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/zh-CN/lessons/digital-signatures');
    await expect.poll(() => page.evaluate(() => localStorage.getItem('algo-path:progress:v1'))).toContain('digital-signatures');
    const documentStartedAt = await page.evaluate(() => performance.timeOrigin);

    const pagination = page.getByRole('navigation', { name: '相邻课程' });
    await pagination.getByRole('link', { name: /上一课/ }).click();
    await expect(page).toHaveURL(/\/lessons\/encryption-basics$/);
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
    await expect(page.getByRole('heading', { level: 1 })).toBeInViewport();
    expect(await page.evaluate(() => performance.timeOrigin)).toBe(documentStartedAt);

    await pagination.getByRole('link', { name: /下一课/ }).click();
    await expect(page).toHaveURL(/\/lessons\/digital-signatures$/);
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);

    if (width === 390) {
      await page.getByRole('button', { name: /课程目录/ }).click();
    }
    const directory = page.getByRole('navigation', { name: '课程目录' });
    const currentLesson = directory.locator('[aria-current="page"]');
    await expect(currentLesson).toBeVisible();
    expect(await currentLesson.evaluate(element => {
      const bounds = element.getBoundingClientRect();
      const directoryBounds = element.closest('nav')!.getBoundingClientRect();
      return bounds.top >= directoryBounds.top && bounds.bottom <= directoryBounds.bottom;
    })).toBe(true);

    // 从目录中间进入另一课，正文仍应从页首开始。
    await directory.getByRole('link', { name: /加密入门/ }).click();
    await expect(page).toHaveURL(/\/lessons\/encryption-basics$/);
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
    await expect(page.getByRole('heading', { level: 1 })).toBeInViewport();
    if (width === 390) {
      await expect(page.getByRole('button', { name: /课程目录/ })).toHaveAttribute('aria-expanded', 'false');
    }
  });

  test(`代码可以收放并独立切换语言：${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/zh-CN/lessons/expression-transform');
    const python = page.locator('.code-panel-python .code-disclosure');
    const c = page.locator('.code-panel-c .code-disclosure');
    await expect(python.locator('.code-block')).not.toBeVisible();
    await python.locator('summary').click();
    await expect(python.locator('.code-block')).toBeVisible();
    await expect(python.getByText('收起代码')).toBeVisible();

    await page.locator('.code-tab-label', { hasText: /^C$/ }).click();
    await expect(c.locator('.code-block')).not.toBeVisible();
    await c.locator('summary').focus();
    await page.keyboard.press('Enter');
    await expect(c.locator('.code-block')).toBeVisible();
    await c.locator('summary').click();
    await expect(c.locator('.code-block')).not.toBeVisible();

    await page.locator('.code-tab-label', { hasText: /^Python$/ }).click();
    await expect(python.locator('.code-block')).toBeVisible();
    await python.locator('summary').click();
    await expect(python.locator('.code-block')).not.toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)).toBe(false);
    await page.screenshot({ path: test.info().outputPath(`collapsed-code-${width}.png`) });
  });
}

test('进入课程的章节锚点仍能准确定位', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/zh-CN/lessons/binary-search');
  const toc = page.getByRole('navigation', { name: '本页内容' });
  const sectionLink = toc.getByRole('link', { name: '找到与找不到都推一遍' });
  const hash = await sectionLink.getAttribute('href');
  await page.goto(`/zh-CN/lessons/binary-search${hash}`);
  await expect(page.getByRole('heading', { name: '找到与找不到都推一遍' })).toBeInViewport();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(100);
});
