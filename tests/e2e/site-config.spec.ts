import { expect, test } from '@playwright/test';

test('生产页面使用配置中的站点地址、反馈入口和备案信息', async ({ page }) => {
  const origin = (process.env.SITE_URL || 'http://127.0.0.1:3010').trim().replace(/\/$/, '');
  const icpNumber = (process.env.ICP_NUMBER || '').trim();
  for (const route of ['/zh-CN', '/zh-CN/learn', '/zh-CN/about', '/zh-CN/review', '/zh-CN/lessons/python-values']) {
    await page.goto(route);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `${origin}${route}`);
    await expect(page.locator('.site-footer')).toBeVisible();
    if (icpNumber) {
      await expect(page.locator('.site-footer a')).toHaveText(icpNumber);
      await expect(page.locator('.site-footer a')).toHaveAttribute('href', process.env.ICP_URL || 'https://beian.miit.gov.cn/');
    } else {
      await expect(page.locator('.site-footer a')).toHaveCount(0);
    }
  }
  await page.goto('/zh-CN/about');
  const email = (process.env.CONTACT_EMAIL || '1302430558@qq.com').trim();
  const feedback = (process.env.FEEDBACK_URL || '').trim() || `mailto:${email}`;
  const feedbackLink = page.locator('section[aria-labelledby="contact-title"] a');
  await expect(feedbackLink).toHaveAttribute('href', new URL(feedback).href);
  await expect(feedbackLink).toContainText(feedback.startsWith('mailto:') ? new URL(feedback).pathname : '提交反馈');
});
