import { defineConfig, devices } from '@playwright/test';

/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './src/e2e',
  
  /* Run tests in files in parallel */
  fullyParallel: true,
  
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,
  
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: [
    ['html'],
    ['json', { outputFile: 'test-results/results.json' }],
    ['junit', { outputFile: 'test-results/results.xml' }],
  ],
  
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL to use in actions like `await page.goto('/')`. */
    baseURL: 'http://localhost:3000',
    
    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'on-first-retry',
    
    /* Take screenshot on failure */
    screenshot: 'only-on-failure',
    
    /* Record video on failure */
    video: 'retain-on-failure',
    
    /* Timeout for individual actions */
    actionTimeout: 10000,
    
    /* Global timeout for each test */
    testTimeout: 30000,
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'chromium',
      use: { 
        ...devices['Desktop Chrome'],
        // Enable GPU for Three.js testing
        launchOptions: {
          args: ['--enable-gpu', '--use-gl=swiftshader'],
        },
      },
    },

    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },

    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },

    /* Test against mobile viewports for responsive design */
    {
      name: 'Mobile Chrome',
      use: { ...devices['Pixel 5'] },
    },
    {
      name: 'Mobile Safari',
      use: { ...devices['iPhone 12'] },
    },

    /* Test against branded browsers for compatibility */
    {
      name: 'Microsoft Edge',
      use: { ...devices['Desktop Edge'], channel: 'msedge' },
    },
    {
      name: 'Google Chrome',
      use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    },

    /* Japanese locale testing */
    {
      name: 'Japanese Desktop',
      use: {
        ...devices['Desktop Chrome'],
        locale: 'ja-JP',
        timezoneId: 'Asia/Tokyo',
      },
    },

    /* High DPI testing for art imagery */
    {
      name: 'High DPI',
      use: {
        ...devices['Desktop Chrome'],
        deviceScaleFactor: 2,
      },
    },

    /* Performance testing setup */
    {
      name: 'Performance',
      use: {
        ...devices['Desktop Chrome'],
        // Throttle network for performance testing
        launchOptions: {
          args: [
            '--enable-gpu',
            '--use-gl=swiftshader',
            '--disable-web-security',
            '--disable-features=TranslateUI',
          ],
        },
      },
    },

    /* Accessibility testing */
    {
      name: 'Accessibility',
      use: {
        ...devices['Desktop Chrome'],
        // Enable screen reader simulation
        extraHTTPHeaders: {
          'Accept-Language': 'ja,en',
        },
      },
    },
  ],

  /* Run your local dev server before starting the tests */
  webServer: {
    command: 'npm run dev',
    url: 'http://localhost:3000',
    reuseExistingServer: !process.env.CI,
    timeout: 120000,
  },

  /* Global setup and teardown */
  globalSetup: require.resolve('./src/e2e/global-setup.ts'),
  globalTeardown: require.resolve('./src/e2e/global-teardown.ts'),

  /* Test output directory */
  outputDir: 'test-results/',

  /* Expect configuration */
  expect: {
    /* Timeout for expect() calls */
    timeout: 5000,
    
    /* Threshold for screenshot comparison */
    threshold: 0.2,
    
    /* Animation handling */
    toHaveScreenshot: {
      mode: 'css',
      animations: 'disabled',
    },
    
    /* Japanese text rendering */
    toMatchSnapshot: {
      threshold: 0.3, // Allow for font rendering differences
    },
  },

  /* Metadata */
  metadata: {
    project: 'Artistic Blog Site',
    description: '日本の美学原理（間・侘寂・簡素）を実装したアートブログサイトのE2Eテスト',
    version: '1.0.0',
  },
});