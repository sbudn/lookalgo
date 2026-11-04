import { expect, test, type Page } from '@playwright/test';

async function expectPageTop(page: Page) {
  // 等待浏览器的平滑滚动结束，避免只检查到路由提交时短暂的 scrollY = 0。
  await page.waitForTimeout(1000);
  expect(await page.evaluate(() => window.scrollY)).toBe(0);
  await expect(page.getByRole('heading', { level: 1 })).toBeInViewport();
}

for (const reducedMotion of ['no-preference', 'reduce'] as const) {
  for (const viewport of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
    test.describe(`${viewport.width}px / ${reducedMotion}`, () => {
      test.use({ viewport, reducedMotion });

      test('首页主题入口和主导航切页后从顶部开始', async ({ page }) => {
        await page.goto('/zh-CN');
        await page.locator('.topic-card[href$="/bubble-sort"]').click();
        await expect(page).toHaveURL(/\/lessons\/bubble-sort$/);
        await expectPageTop(page);

        for (const path of ['/zh-CN/learn', '/zh-CN/about', '/zh-CN']) {
          await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }));
          await page.locator(`.nav-links a[href="${path}"]`).click();
          await expect(page).toHaveURL(new RegExp(`${path}$`));
          await expectPageTop(page);
        }
      });

      test('学习路线、相邻课程和侧栏切课后从顶部开始', async ({ page }) => {
        await page.goto('/zh-CN/learn');
        await page.locator('#trees > summary').click();
        await page.locator('#trees .map-lesson').first().click();
        await expect(page).toHaveURL(/\/lessons\/tree-basics$/);
        await expectPageTop(page);

        await page.locator('.lesson-pagination a.next').click();
        await expect(page).toHaveURL(/\/lessons\/binary-tree-traversals$/);
        await expectPageTop(page);

        await page.locator('.lesson-pagination a.previous').click();
        await expect(page).toHaveURL(/\/lessons\/tree-basics$/);
        await expectPageTop(page);

        if (viewport.width <= 720) await page.getByRole('button', { name: /课程目录/ }).click();
        await page.locator('.sidebar-lesson[href$="/binary-tree-traversals"]').click();
        await expect(page).toHaveURL(/\/lessons\/binary-tree-traversals$/);
        await expectPageTop(page);
      });

      test('跨页和页内锚点仍定位到指定章节', async ({ page }) => {
        await page.goto('/zh-CN/learn');
        await page.locator('#trees > summary').click();
        await page.locator('#trees a[href="/zh-CN/review#trees"]').click();
        await expect(page).toHaveURL(/\/review#trees$/);
        await expect(page.locator('#trees h2')).toBeInViewport();
        expect(await page.evaluate(() => window.scrollY)).toBeGreaterThan(0);

        await page.locator('.review-index a[href="#projects"]').click();
        await expect(page).toHaveURL(/\/review#projects$/);
        await expect(page.locator('#projects h2')).toBeInViewport();
      });
    });
  }
}
