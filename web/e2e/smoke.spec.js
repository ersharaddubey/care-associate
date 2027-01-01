import { test, expect } from "@playwright/test";

/**
 * Responsive + browser smoke tests for Care Associate public pages.
 *
 * These run across 4 projects (desktop, tablet, mobile, mobile-landscape).
 * They assert things that break real users regardless of device: nav present,
 * key content visible, hero renders, footer present, emergency control
 * available, and no horizontal overflow (a common responsive regression).
 */

const KEY_PAGES = [
  "/",
  "/services",
  "/token-booking",
  "/jobs",
];

test.describe("Page shell", () => {
  for (const path of KEY_PAGES) {
    test(`loads cleanly at ${path}`, async ({ page }) => {
      const errors = [];
      page.on("pageerror", (err) => errors.push(String(err)));

      const resp = await page.goto(path, { waitUntil: "domcontentloaded" });
      expect(resp.ok()).toBeTruthy();

      // No uncaught JS errors.
      expect(errors).toEqual([]);

      // Core shell present.
      await expect(page.locator("header")).toBeVisible();
      await expect(page.locator("footer")).toBeVisible();
      await expect(page.locator("main")).toBeVisible();

      // Brand logo present in header.
      await expect(page.locator("header .logo, header .logo-img").first()).toBeVisible();
    });
  }
});

test.describe("Navigation", () => {
  test("header nav links are reachable and anchor the site", async ({ page }) => {
    await page.goto("/", { waitUntil: "domcontentloaded" });
    const links = page.locator("header .topnav a, header .topnav > a");
    const count = await links.count();
    expect(count).toBeGreaterThanOrEqual(3);

    // The primary CTA should be visible.
    const cta = page.locator("header .head-cta, header .navcta");
    await expect(cta.first()).toBeVisible();
  });

  test("mobile quickbar appears on small screens", async ({ page }) => {
    await page.goto("/", { waitUntil: "domcontentloaded" });
    // Pixel 8 project is 393px wide — quickbar should be visible there.
    const quickbar = page.locator(".mobile-quickbar");
    await expect(quickbar).toBeVisible();
  });
});

test.describe("Responsive layout integrity", () => {
  for (const path of KEY_PAGES) {
    test(`no horizontal overflow at ${path}`, async ({ page }) => {
      await page.goto(path, { waitUntil: "domcontentloaded" });
      const overflow = await page.evaluate(() => ({
        scrollW: document.documentElement.scrollWidth,
        clientW: document.documentElement.clientWidth,
      }));
      // Allow a 1px rounding tolerance; a real break overflows by tens+ px.
      expect(overflow.scrollW).toBeLessThanOrEqual(overflow.clientW + 1);
    });
  }

  test("service cards wrap into columns without clipping", async ({ page }) => {
    await page.goto("/services", { waitUntil: "domcontentloaded" });
    const grid = page.locator(".svc-grid, .cards, .features-grid").first();
    await expect(grid).toBeVisible();
    const overflow = await page.evaluate(() => ({
      scrollW: document.documentElement.scrollWidth,
      clientW: document.documentElement.clientWidth,
    }));
    expect(overflow.scrollW).toBeLessThanOrEqual(overflow.clientW + 1);
  });
});

test.describe("Home hero & content", () => {
  test("home hero renders headline and primary actions", async ({ page }) => {
    await page.goto("/", { waitUntil: "domcontentloaded" });
    const hero = page.locator("main .hero").first();
    await expect(hero).toBeVisible();
    // Headline is the largest text block in the hero.
    const h1 = page.locator("main h1").first();
    await expect(h1).toBeVisible();
    await expect(h1).not.toBeEmpty();

    // At least one action link/button in the hero.
    const actions = hero.locator("a, button");
    await expect(actions.first()).toBeVisible();
  });

  test("service icons are applied to home cards", async ({ page }) => {
    await page.goto("/", { waitUntil: "domcontentloaded" });
    const badges = page.locator(".svc-card .svc-ico svg");
    const count = await badges.count();
    expect(count).toBeGreaterThanOrEqual(10);
  });
});

test.describe("Footer & emergency", () => {
  test("footer has contact + nav columns", async ({ page }) => {
    await page.goto("/", { waitUntil: "domcontentloaded" });
    const foot = page.locator("footer");
    await expect(foot).toBeVisible();
    // Footer should have at least a few links.
    const links = foot.locator("a");
    expect(await links.count()).toBeGreaterThanOrEqual(3);
  });

  test("emergency control is present", async ({ page }) => {
    await page.goto("/", { waitUntil: "domcontentloaded" });
    // The ambulance FAB should be reachable on every page.
    const emergency = page.locator(".ambulance-fab").first();
    await expect(emergency).toBeVisible();
  });
});

test.describe("Accessibility basics", () => {
  test("primary pages have a documented title", async ({ page }) => {
    await page.goto("/", { waitUntil: "domcontentloaded" });
    const title = await page.title();
    expect(title.length).toBeGreaterThan(0);
  });

  test("decorative icons are hidden from assistive tech", async ({ page }) => {
    await page.goto("/", { waitUntil: "domcontentloaded" });
    // The SVG sprite must be aria-hidden (it is decorative symbol storage).
    const sprite = page.locator("svg.svg-sprite");
    const hidden = await sprite.getAttribute("aria-hidden");
    expect(hidden).toBe("true");
  });
});
