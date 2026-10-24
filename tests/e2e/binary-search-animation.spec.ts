import { expect, test, type Page } from '@playwright/test';

async function openDemo(page: Page) {
  await page.goto('/zh-CN/lessons/binary-search');
  const panel = page.locator('.lesson-demo');
  await expect(panel.getByRole('button', { name: '播放', exact: true })).toBeVisible();
  return panel;
}

test('二分动画与单步、回看及预测使用相同状态', async ({ page }) => {
  const panel = await openDemo(page);
  await expect(panel.locator('.binary-summary')).toContainText('候选区间 [0, 6]');
  await expect(panel.locator('.binary-cell[data-state=mid]')).toHaveAttribute('data-index', '3');
  await panel.getByRole('radio', { name: '保留左半边', exact: true }).check();
  await panel.getByRole('button', { name: '检查预测', exact: true }).click();
  await expect(panel.getByText(/暂时不对/)).toBeVisible();
  await expect(panel.locator('.binary-summary')).toContainText('[0, 6]');
  await panel.getByRole('button', { name: '执行本步', exact: true }).click();
  await expect(panel.locator('.binary-summary')).toContainText('候选区间 [4, 6]');
  await expect(panel.locator('.binary-cell[data-state=excluded]')).toHaveCount(4);
  await expect(panel.locator('.binary-cell[data-state=mid]')).toHaveAttribute('data-index', '5');
  await expect(panel.locator('.demo-variables')).toContainText('left4');
  await panel.getByRole('button', { name: '上一步', exact: true }).click();
  await expect(panel.locator('.binary-cell[data-state=excluded]')).toHaveCount(0);
  await expect(panel.locator('.demo-timeline output')).toHaveText('0 / 3');
  await expect(panel.getByText(/暂时不对/)).toHaveCount(0);
});

test('播放、变速、暂停、拖动进度、完成与重新播放', async ({ page }) => {
  await page.clock.install({ time: new Date('2026-10-22T12:00:00Z') });
  const panel = await openDemo(page);
  await page.clock.pauseAt(new Date('2026-10-22T12:01:00Z'));
  await panel.getByLabel('播放速度').selectOption('0.5');
  await panel.getByRole('button', { name: '播放', exact: true }).click();
  await page.clock.runFor(1700);
  await expect(panel.locator('.demo-timeline output')).toHaveText('0 / 3');
  await page.clock.runFor(1600);
  await expect(panel.locator('.demo-timeline output')).toHaveText('1 / 3');
  await panel.getByRole('button', { name: '暂停', exact: true }).click();
  await page.clock.runFor(4000);
  await expect(panel.locator('.demo-timeline output')).toHaveText('1 / 3');
  await panel.getByLabel('播放速度').selectOption('2');
  await panel.getByRole('button', { name: '播放', exact: true }).click();
  await page.clock.runFor(850);
  await expect(panel.locator('.demo-timeline output')).toHaveText('2 / 3');
  const timeline = panel.getByRole('slider', { name: /演示进度/ });
  await timeline.press('Home');
  await expect(panel.getByRole('button', { name: '播放', exact: true })).toHaveAttribute('aria-pressed', 'false');
  await page.clock.runFor(2000);
  await expect(panel.locator('.demo-timeline output')).toHaveText('0 / 3');
  await panel.getByRole('button', { name: '播放', exact: true }).click();
  for (let index = 1; index <= 3; index++) {
    await page.clock.runFor(850);
    await expect(panel.locator('.demo-timeline output')).toHaveText(`${index} / 3`);
  }
  await expect(panel.locator('.binary-summary')).toContainText('找到：索引 4');
  await expect(panel.getByRole('button', { name: '执行本步', exact: true })).toBeDisabled();
  await expect(panel.getByRole('button', { name: '重新播放', exact: true })).toHaveAttribute('aria-pressed', 'false');
  await page.clock.runFor(2000);
  await expect(panel.locator('.demo-timeline output')).toHaveText('3 / 3');
  await panel.getByRole('button', { name: '重新播放', exact: true }).click();
  await expect(panel.locator('.demo-timeline output')).toHaveText('0 / 3');
  await expect(panel.getByRole('button', { name: '暂停', exact: true })).toBeVisible();
  await panel.getByRole('button', { name: '重置操作', exact: true }).click();
  await page.clock.runFor(2000);
  await expect(panel.locator('.demo-timeline output')).toHaveText('0 / 3');
  await expect(panel.getByRole('button', { name: '播放', exact: true })).toBeVisible();
});

test('应用新输入清理播放定时器，空列表与重复值正确显示', async ({ page }) => {
  await page.clock.install({ time: new Date('2026-10-22T12:00:00Z') });
  const panel = await openDemo(page);
  await page.clock.pauseAt(new Date('2026-10-22T12:01:00Z'));
  await panel.getByRole('button', { name: '播放', exact: true }).click();
  await panel.getByRole('button', { name: '重复值', exact: true }).click();
  await page.clock.runFor(4000);
  await expect(panel.locator('.demo-timeline output')).toHaveText('0 / 1');
  await expect(panel.getByRole('button', { name: '播放', exact: true })).toHaveAttribute('aria-pressed', 'false');
  await panel.getByRole('button', { name: '执行本步', exact: true }).click();
  await expect(panel.locator('.binary-summary')).toContainText('找到：索引 2');
  await expect(panel.locator('.binary-cell[data-state=found]')).toHaveAttribute('data-index', '2');
  await panel.getByRole('button', { name: '空列表', exact: true }).click();
  await expect(panel.locator('.binary-empty')).toContainText('空列表');
  await expect(panel.getByRole('button', { name: '播放', exact: true })).toBeDisabled();
  await expect(panel.getByRole('slider', { name: /演示进度/ })).toBeDisabled();
  await page.clock.runFor(4000);
  await expect(panel.locator('.demo-timeline output')).toHaveText('0 / 0');
});

test('未找到时呈现交错边界，单元素命中与越界均可回看', async ({ page }) => {
  const panel = await openDemo(page);
  await panel.getByRole('button', { name: '找不到', exact: true }).click();
  await panel.getByRole('slider', { name: /演示进度/ }).press('End');
  await expect(panel.locator('.binary-summary')).toContainText('候选区间为空');
  await expect(panel.locator('.demo-variables')).toContainText('left3');
  await expect(panel.locator('.demo-variables')).toContainText('right2');
  await expect(panel.locator('.binary-cell[data-state=excluded]')).toHaveCount(7);
  await panel.getByLabel('数字列表（最多8项）').fill('[-5]');
  await panel.getByLabel('查找目标', { exact: true }).fill('-5');
  await panel.getByRole('button', { name: '应用输入', exact: true }).click();
  await panel.getByRole('button', { name: '执行本步', exact: true }).click();
  await expect(panel.locator('.binary-summary')).toContainText('找到：索引 0');
  for (const target of ['-6', '0']) {
    await panel.getByLabel('查找目标', { exact: true }).fill(target);
    await panel.getByRole('button', { name: '应用输入', exact: true }).click();
    await panel.getByRole('button', { name: '执行本步', exact: true }).click();
    await expect(panel.locator('.binary-summary')).toContainText('返回 −1');
    await expect(panel.locator('.binary-sentinel')).toBeVisible();
    await panel.getByRole('button', { name: '上一步', exact: true }).click();
    await expect(panel.locator('.binary-cell[data-state=mid]')).toHaveAttribute('data-index', '0');
  }
});

test('手机宽度下图内滚动，动画遵循减少动态效果设置', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  const panel = await openDemo(page);
  const duration = () => panel.locator('.binary-pointer-left').evaluate(element => parseFloat(getComputedStyle(element).transitionDuration));
  expect(await duration()).toBeGreaterThan(.1);
  await panel.getByRole('button', { name: '执行本步', exact: true }).click();
  await expect.poll(() => panel.locator('.binary-canvas').evaluate(element => element.scrollLeft)).toBeGreaterThan(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)).toBe(false);
  await panel.locator('.binary-visual').screenshot({ path: test.info().outputPath('binary-mobile.png') });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  expect(await duration()).toBeLessThan(.001);
  expect(errors).toEqual([]);
});
