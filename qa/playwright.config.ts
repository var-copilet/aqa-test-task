import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',

  timeout: 30000,

  retries: 0,

  reporter: 'line',   // only show result in terminal, no folders created

  use: {
    baseURL: 'http://localhost:8080',
    headless: false,
    trace: 'off',
    screenshot: 'off',
    video: 'off'
  }
});