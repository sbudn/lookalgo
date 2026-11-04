// Public site settings only. Keep credentials out of this schema and examples.
export const siteEnv = [
  { name: 'SITE_URL', example: 'https://lookalgo.top', local: 'http://127.0.0.1:3010', description: '网站完整源地址（协议 + 域名），不包含路径。正式上线前核对域名和 HTTPS。' },
  { name: 'CONTACT_EMAIL', example: '1302430558@qq.com', description: '公开的联系邮箱。' },
  { name: 'FEEDBACK_URL', example: '', description: '可选：https://… 或 mailto:…；留空时使用上面的联系邮箱。' },
  { name: 'ICP_NUMBER', example: '湘ICP备2026051425号', description: '本站已获批的备案号；未配置或留空时使用此默认值。' },
  { name: 'ICP_URL', example: 'https://beian.miit.gov.cn/', description: '备案查询链接，默认指向工信部备案管理系统。' },
];

export function renderEnvExample({ local = false } = {}) {
  return '# Generated from config/site-env.mjs by bun run env:example.\n'
    + '# 此文件仅含公开配置；真实环境文件不要提交到 Git。\n\n'
    + siteEnv.map(field => `# ${field.description}\n${field.name}=${local && field.local ? field.local : field.example}\n`).join('\n');
}

/** @param {Record<string, string | undefined>} env */
export function readSiteConfig(env = process.env, { production = env.NODE_ENV === 'production' } = {}) {
  const value = (/** @type {string} */ name) => (env[name] ?? '').trim();
  const origin = value('SITE_URL');
  if (production && !origin) throw new Error('生产构建必须设置 SITE_URL；请配置服务器环境文件或 .env.local。');
  const siteUrl = parseUrl('SITE_URL', origin || siteEnv[0].local, ['http:', 'https:']);
  if (siteUrl.pathname !== '/' || siteUrl.search || siteUrl.hash) {
    throw new Error('SITE_URL 只能包含协议和域名（可以包含端口），不能包含路径、查询参数或片段。');
  }
  const contactEmail = value('CONTACT_EMAIL') || siteEnv[1].example;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail)) throw new Error('CONTACT_EMAIL 必须是有效的邮箱地址。');
  const feedbackUrl = parseUrl('FEEDBACK_URL', value('FEEDBACK_URL') || `mailto:${contactEmail}`, ['http:', 'https:', 'mailto:']);
  if (feedbackUrl.protocol === 'mailto:' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(feedbackUrl.pathname)) {
    throw new Error('FEEDBACK_URL 的 mailto 地址必须包含有效邮箱。');
  }
  const icpUrl = parseUrl('ICP_URL', value('ICP_URL') || siteEnv[4].example, ['http:', 'https:']);
  return {
    siteUrl: siteUrl.origin,
    contactEmail,
    feedbackUrl: feedbackUrl.href,
    icpNumber: value('ICP_NUMBER') || siteEnv[3].example,
    icpUrl: icpUrl.href,
  };
}

/** @param {string} name @param {string} raw @param {string[]} protocols */
function parseUrl(name, raw, protocols) {
  let url;
  try { url = new URL(raw); } catch { throw new Error(`${name} 必须是完整有效的 URL。`); }
  if (!protocols.includes(url.protocol) || url.username || url.password) {
    throw new Error(`${name} 的协议不受支持，或包含不允许的用户凭据。`);
  }
  return url;
}
