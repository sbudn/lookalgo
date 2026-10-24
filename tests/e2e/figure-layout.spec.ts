import { expect, test } from '@playwright/test';

const lessons = ['linked-list-insert-delete', 'linked-list-reverse-concat', 'polynomial-linked-list'];

for (const width of [320, 768, 1440]) {
  for (const lesson of lessons) {
    test(`${lesson} 图解完整显示，窄屏在图内滚动：${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 960 });
      await page.goto(`/zh-CN/lessons/${lesson}`);
      await expect(page.locator('.figure')).toHaveCount(2);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);

      const regions = page.locator('.figure-viewport');
      for (let i = 0; i < await regions.count(); i++) {
        const region = regions.nth(i);
        await expect(region).toHaveAttribute('tabindex', '0');
        const geometry = await region.evaluate(el => {
          const svg = el.querySelector('svg')!;
          const view = svg.viewBox.baseVal;
          const clipped = [...svg.querySelectorAll<SVGGraphicsElement>('text')].filter(text => {
            const b = text.getBBox();
            return b.x < -1 || b.y < -1 || b.x + b.width > view.width + 1 || b.y + b.height > view.height + 1;
          }).map(text => text.textContent);
          el.scrollLeft = el.scrollWidth;
          return { clipped, canvasWidth: svg.getBoundingClientRect().width, scrollLeft: el.scrollLeft };
        });
        expect(geometry.clipped).toEqual([]);
        expect(geometry.canvasWidth).toBeGreaterThanOrEqual(559);
        if (width === 320) expect(geometry.scrollLeft).toBeGreaterThan(0);
        await region.evaluate(el => { el.scrollLeft = 0; });
      }
      await page.locator('.figure').first().screenshot({ path: test.info().outputPath(`${lesson}-${width}.png`) });
    });
  }
}
