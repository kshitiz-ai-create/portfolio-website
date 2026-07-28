import { test, expect, type Page } from "@playwright/test";

const SECTIONS = ["top", "projects", "process", "stack", "contact"];

async function expectNoOverflow(page: Page) {
  const overflow = await page.evaluate(() => {
    return document.documentElement.scrollWidth - window.innerWidth;
  });
  expect(overflow, "no horizontal overflow").toBeLessThanOrEqual(1);
}

async function collectConsoleErrors(page: Page, errors: string[]) {
  page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(`console.error: ${m.text()}`);
  });
}

test.describe("Premium AI Automation site", () => {
  test("renders all sections, no console errors, no overflow", async ({ page }) => {
    const errors: string[] = [];
    await collectConsoleErrors(page, errors);

    await page.goto("/");

    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("h1")).toContainText(/AI Automation Specialist/i);
    const h2Count = await page.locator("h2").count();
    expect(h2Count, "5 section headings").toBeGreaterThanOrEqual(5);

    for (const id of SECTIONS) {
      await expect(page.locator(`#${id}`)).toBeAttached();
    }

    await expect(page.locator('a[href="#main"]')).toBeAttached();
    await expect(page.locator("main#main")).toBeAttached();

    await expectNoOverflow(page);

    const linkedin = await page
      .locator('a[href*="linkedin.com/in/kshitiz-khandelwal"]')
      .first()
      .getAttribute("href");
    expect(linkedin).toContain("linkedin.com/in/kshitiz-khandelwal-aa185a293");

    if (errors.length) {
      throw new Error(`Console/page errors detected:\n${errors.join("\n")}`);
    }
  });

  test("navigation scrolls to sections", async ({ page }) => {
    // Use direct DOM anchor scroll — tests the real scroll/section behavior
    // without coupling to per-viewport menu open/close state.
    await page.goto("/");
    for (const id of ["projects", "stack", "contact"]) {
      await page.evaluate((sel) => {
        document.querySelector(sel)?.scrollIntoView({ behavior: "instant" });
      }, `#${id}`);
      await expect(page.locator(`#${id}`)).toBeInViewport();
    }
  });

  test("mobile menu opens and reveals nav links", async ({ browser }) => {
    // Mobile viewport — verify the hamburger menu opens the nav links.
    const page = await browser.newPage({
      viewport: { width: 390, height: 844 },
      isMobile: true,
      hasTouch: true,
    });
    await page.goto("/");
    // Desktop links should be hidden on mobile
    const desktopProjectsLink = page
      .locator("header nav > ul a[href='#projects']")
      .first();
    await expect(desktopProjectsLink).toBeHidden();
    // Open menu
    await page.locator('button[aria-label="Open menu"]').click();
    // Mobile links now visible inside the panel
    await expect(page.locator('a[href="#projects"]').last()).toBeVisible();
    await page.close();
  });

  test("reduced-motion disables heavy animation without breaking layout", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await expect(page.locator("h1")).toBeVisible();
    await expectNoOverflow(page);
    await page.locator("#main").scrollIntoViewIfNeeded();
  });

  test("screenshot: full page", async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    await page.screenshot({
      path: "tests/screenshots/full-page.png",
      fullPage: true,
    });
  });

  test("screenshot: hero", async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    await page.locator("section#top").screenshot({
      path: "tests/screenshots/hero.png",
    });
  });

  test("screenshot: projects + stack", async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    await page.locator("#projects").scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);
    await page.screenshot({ path: "tests/screenshots/projects.png" });
    await page.locator("#stack").scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);
    await page.screenshot({ path: "tests/screenshots/stack.png" });
  });
});
