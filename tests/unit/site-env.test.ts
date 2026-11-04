import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { readSiteConfig, renderEnvExample } from '../../config/site-env.mjs';

describe('站点环境配置', () => {
  it('生产环境必须明确指定站点地址，并拒绝错误源地址', () => {
    expect(() => readSiteConfig({}, { production: true })).toThrow('SITE_URL');
    for (const siteUrl of ['invalid', 'javascript:alert(1)', 'https://user:pass@example.com', 'https://example.com/zh-CN', 'https://example.com?x=1']) {
      expect(() => readSiteConfig({ SITE_URL: siteUrl })).toThrow('SITE_URL');
    }
    expect(readSiteConfig({ SITE_URL: ' https://lookalgo.top/ ' }).siteUrl).toBe('https://lookalgo.top');
  });

  it('本机默认值、联系邮箱回退和本站备案号可正常使用', () => {
    const config = readSiteConfig({ CONTACT_EMAIL: 'owner@example.com' });
    expect(config.siteUrl).toBe('http://127.0.0.1:3010');
    expect(config.feedbackUrl).toBe('mailto:owner@example.com');
    expect(config.icpNumber).toBe('湘ICP备2026051425号');
    expect(readSiteConfig({ ICP_NUMBER: '   ' }).icpNumber).toBe('湘ICP备2026051425号');
    expect(readSiteConfig({ ICP_NUMBER: ' 测试备案号 ' }).icpNumber).toBe('测试备案号');
    expect(config.icpUrl).toBe('https://beian.miit.gov.cn/');
    expect(readSiteConfig({ FEEDBACK_URL: 'https://example.com/feedback', ICP_NUMBER: '测试备案号' }).feedbackUrl).toBe('https://example.com/feedback');
  });

  it('拒绝无效邮箱和危险的反馈/备案链接', () => {
    expect(() => readSiteConfig({ CONTACT_EMAIL: 'invalid' })).toThrow('CONTACT_EMAIL');
    expect(() => readSiteConfig({ FEEDBACK_URL: 'mailto:invalid' })).toThrow('FEEDBACK_URL');
    expect(() => readSiteConfig({ FEEDBACK_URL: 'javascript:alert(1)' })).toThrow('FEEDBACK_URL');
    expect(() => readSiteConfig({ ICP_URL: 'data:text/html,hello' })).toThrow('ICP_URL');
  });

  it('已提交的示例与配置定义一致，不读取本机配置值', () => {
    expect(readFileSync(new URL('../../.env.example', import.meta.url), 'utf8')).toBe(renderEnvExample());
    expect(renderEnvExample()).toContain('SITE_URL=https://lookalgo.top');
    expect(renderEnvExample()).toContain('ICP_NUMBER=湘ICP备2026051425号');
    expect(renderEnvExample({ local: true })).toContain('SITE_URL=http://127.0.0.1:3010');
  });
});
