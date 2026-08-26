import { defineConfig,devices } from '@playwright/test';
import { config } from './config/testConfig';

console.log('Petstore Base URL:', config.petstoreBaseUrl);

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: 1,
  reporter: 'html',

  use: {
  baseURL: config.petstoreBaseUrl,
  trace: 'on-first-retry',
   headless: false
},

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] }
    }
  ]
});