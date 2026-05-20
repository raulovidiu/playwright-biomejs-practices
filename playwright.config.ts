import { defineConfig, devices } from '@playwright/test';


export default defineConfig({
  
  testDir: './tests',
  reporter: 'html',
  fullyParallel: true,

  use: {
    baseURL: 'http://localhost:3000/',
    actionTimeout: 5000,
    headless: false,
    launchOptions: { slowMo: 500 },
  },

  webServer: {
    command: 'npm run start',
    url: 'http://localhost:3000/',
    reuseExistingServer: true
  },

  projects: [
    {
      name: 'firefox',
      use: {...devices['Desktop Firefox']}
    }
  ]

});
