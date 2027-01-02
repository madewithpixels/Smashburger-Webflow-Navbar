// SmashBurger end-to-end tests. See README.md.
const { defineConfig } = require('@playwright/test');

// The browsers run the same tests. "live" reads a published page and is never part of `npm test`.
const local = { testIgnore: /live\.spec\.js/ };
module.exports = defineConfig({
  testDir: './specs',
  fullyParallel: true,
  timeout: 30000,
  retries: 0, // a test that passes on the second go is a fault to look into, not a pass
  reporter: [['list'], ['html', { open: 'never' }], ['json', { outputFile: 'test-results/results.json' }]],
  use: { screenshot: 'only-on-failure', trace: 'retain-on-failure' },
  projects: [
    { name: 'chromium', use: { browserName: 'chromium' }, ...local },
    { name: 'firefox', use: { browserName: 'firefox' }, ...local },
    { name: 'webkit', use: { browserName: 'webkit' }, ...local },
    // A browser from before popovers (Chrome 113 or older). Give its path: OLD_CHROME=/path/to/chrome npm run test:old
    ...(process.env.OLD_CHROME
      ? [{ name: 'old-chrome', testMatch: /menu\.spec\.js/, use: { browserName: 'chromium', launchOptions: { executablePath: process.env.OLD_CHROME, args: ['--no-sandbox'] } } }]
      : []),
    { name: 'live', testMatch: /live\.spec\.js/, use: { browserName: 'chromium' } },
  ],
});
