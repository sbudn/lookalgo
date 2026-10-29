import { existsSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { readSiteConfig, renderEnvExample } from '../config/site-env.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const args = new Set(process.argv.slice(2));
try {
  if (args.has('--example')) {
    writeFileSync(resolve(root, '.env.example'), renderEnvExample(), 'utf8');
    console.log('已从 config/site-env.mjs 生成 .env.example（不读取本机环境值）。');
  } else if (args.has('--init')) {
    const target = resolve(root, '.env.local');
    if (existsSync(target)) {
      console.log('.env.local 已存在，已保留；请按 .env.example 补充配置。');
    } else {
      writeFileSync(target, renderEnvExample({ local: true }), { encoding: 'utf8', flag: 'wx', mode: 0o600 });
      console.log('已创建 .env.local，默认使用本机 3010 端口。');
    }
  } else if (args.has('--check')) {
    readSiteConfig(process.env, { production: args.has('--production') || process.env.NODE_ENV === 'production' });
    console.log('站点环境配置检查通过。');
  } else {
    throw new Error('使用 --example、--init 或 --check [--production]。');
  }
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
}
