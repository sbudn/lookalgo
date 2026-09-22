import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests/e2e',
  use: {
    baseURL: 'http://127.0.0.1:3011',
    trace: 'retain-on-failure',
    reducedMotion: 'reduce',
  },
  webServer: {
    command: 'bun --bun ./node_modules/next/dist/bin/next start --hostname 127.0.0.1 --port 3011',
    reuseExistingServer: false,
    timeout: 30_000,
    url: 'http://127.0.0.1:3011/zh-CN',
  },
});
