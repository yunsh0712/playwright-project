// playwright.config.ts
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  reporter: [
  ['html', { open: 'always' }]
  ],
  timeout: 300_000,
  use: {
    launchOptions: {
      args: [
        '--disable-popup-blocking'
      ]
    }
  },
  
  projects: [
    { name: 'chromium', testMatch: ['**/*.web.spec.ts'], use: { ...devices['Desktop Chrome'] } },
    { name: 'webkit',   testMatch: ['**/*.web.spec.ts'], use: { ...devices['Desktop Safari'] } },
    { name: 'ios',      testMatch: ['**/*.ios.spec.ts'],  use: {}, workers: 1 },
    { name: 'android',  testMatch: ['**/*.aos.spec.ts'],  use: {}, workers: 1 },
    { name: 'ios',testMatch: ['**/*.ios_native.spec.ts'],  use: {}, workers: 1 },
  ],
});