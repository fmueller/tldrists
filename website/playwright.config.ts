import { defineConfig, devices } from '@playwright/test'

const port = 4321
const chromiumExecutablePath =
  process.env['PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH']
const chromiumLaunch = chromiumExecutablePath
  ? {
      launchOptions: {
        executablePath: chromiumExecutablePath,
        args: ['--no-sandbox'],
      },
    }
  : {}

/**
 * Chromium runs every journey; WebKit (Safari's engine) runs the layout and
 * silhouette checks on an iPhone and an iPad, because Safari is where
 * layout and SVG bugs hide. Without WebKit installed locally, run
 * `--project desktop --project mobile`.
 */
export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: true,
  forbidOnly: Boolean(process.env['CI']),
  retries: process.env['CI'] ? 1 : 0,
  reporter: 'list',
  use: {
    baseURL: `http://localhost:${port}`,
    trace: 'retain-on-failure',
    contextOptions: { reducedMotion: 'reduce' },
  },
  projects: [
    {
      name: 'desktop',
      use: { ...devices['Desktop Chrome'], ...chromiumLaunch },
      testIgnore: /layout\.spec\.ts/,
    },
    {
      name: 'mobile',
      use: { ...devices['Pixel 7'], ...chromiumLaunch },
      testMatch: /layout\.spec\.ts/,
    },
    {
      name: 'iphone',
      use: { ...devices['iPhone 15'] },
      testMatch: /(layout|silhouettes)\.spec\.ts/,
    },
    {
      name: 'tablet',
      use: { ...devices['iPad Mini'] },
      testMatch: /layout\.spec\.ts/,
    },
  ],
  webServer: {
    command: `pnpm build && pnpm preview --port ${port} --ignore-lock`,
    url: `http://localhost:${port}`,
    reuseExistingServer: !process.env['CI'],
    timeout: 180_000,
  },
})
