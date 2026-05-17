import { defineConfig, devices } from '@playwright/test';

export default defineConfig({

  testDir: './tests',  

  timeout: 60000,

  fullyParallel: false,

  retries: 1,

  reporter: [
    ['list'],              
    ['html', { open: 'never' }]  
  ],

  use: {

    browserName: 'chromium',

    headless: false,   

    screenshot: 'only-on-failure',
    
    video: 'retain-on-failure',
    
    trace: 'on-first-retry',
    
    ignoreHTTPSErrors: true,

    viewport: { width: 1280, height: 720 },
    
  },

 
  projects: [
    {
      name: 'Chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    
    // {
    //   name: 'Firefox',
    //   use: { ...devices['Desktop Firefox'] },
    // },
    // {
    //   name: 'WebKit',
    //   use: { ...devices['Desktop Safari'] },
    // },
  ],

  
  outputDir: 'test-results/',

});