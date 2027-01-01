import { defineConfig, devices } from "@playwright/test";

/**
 * Playwright config for Care Associate responsive + browser testing.
 *
 * The production build (`npm run build`) runs from the public `web/` dir. We
 * drive the dev server here because it needs the inline env vars that the build
 * script also injects. Set `E2E_BASE` to point at an already-running host.
 */

const E2E_BASE = process.env.E2E_BASE || "http://localhost:3000";

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: process.env.CI ? "github" : "list",
  use: {
    baseURL: E2E_BASE,
    trace: "on-first-retry",
    screenshot: "only-on-failure",
  },
  projects: [
    // Desktop — full-viewport viewport, exercises the sticky header + inline nav.
    { name: "desktop-chrome", use: { ...devices["Desktop Chrome"] } },
    // Tablet-ish — header should stop being sticky and scroll with the page.
    {
      name: "tablet-safari",
      use: { ...devices["iPad (gen 7)"] },
    },
    // Mobile — fixed bottom quickbar, single-column layouts.
    { name: "mobile-chrome", use: { ...devices["Pixel 8"] } },
    // Mobile landscape — small-height constraint.
    {
      name: "mobile-landscape",
      use: {
        ...devices["iPhone 13"],
        viewport: { width: 900, height: 400 },
      },
    },
  ],
  webServer: {
    command: "NEXT_PUBLIC_API_URL=http://localhost:3000 NEXT_PUBLIC_SITE_URL=http://localhost:3000 npm run dev",
    url: E2E_BASE,
    reuseExistingServer: !process.env.CI,
    timeout: 180_000,
  },
});
