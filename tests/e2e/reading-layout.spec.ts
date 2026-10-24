import { expect, test } from '@playwright/test';

for (const width of [320, 768, 1280, 1440, 1920]) {
  test(`图解阅读布局与完整课程入口：${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 960 });
    await page.goto('/zh-CN');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(page.locator('.topic-card')).toHaveCount(8);
    expect(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)).toBe(false);
    await page.screenshot({ path: test.info().outputPath(`home-${width}.png`), fullPage: true });

    await page.getByRole('link', { name: /浏览全部章节/ }).click();
    await expect(page.locator('.chapter-map .map-lesson')).toHaveCount(96);
    await page.goto('/zh-CN/lessons/binary-search');
    await expect(page.locator('.concept-diagram')).toBeVisible();
    await expect(page.getByRole('button', { name: /标记本课/ })).toHaveCount(0);
    await expect(page.locator('.sidebar-module[open]')).toHaveCount(1);
    if (width >= 1280) {
      const toc = page.getByRole('navigation', { name: '本页内容' });
      await expect(toc).toBeVisible();
      await toc.getByRole('link', { name: '找到与找不到都推一遍' }).click();
      await expect(page.getByRole('heading', { name: '找到与找不到都推一遍' })).toBeInViewport();
      await expect(toc.getByRole('link', { name: '找到与找不到都推一遍' })).toHaveAttribute('aria-current', 'location');
      await page.screenshot({ path: test.info().outputPath('reading-desktop.png') });
      await toc.getByRole('link', { name: '折半的工作量与返回标记' }).click();
      await expect(toc.getByRole('link', { name: '折半的工作量与返回标记' })).toHaveAttribute('aria-current', 'location');
      await page.screenshot({ path: test.info().outputPath('reading-typography.png') });
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)).toBe(false);
    await page.locator('.concept-diagram').screenshot({ path: test.info().outputPath(`diagram-${width}.png`) });
  });
}
