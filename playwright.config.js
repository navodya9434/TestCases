import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',

  reporter: [
    ['list'], // console output
    ['html', { open: 'always' }] // generate and open report automatically
  ],

  use: {
    headless: false,       // opens browser so you can see tests running
    slowMo: 250,           // slows actions down for visibility
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
});
