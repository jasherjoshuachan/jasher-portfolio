import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

// Static export emits this page as out/404.html. The python test server has no
// SPA-style fallback, so a missing route serves its own 404 rather than ours —
// hit /404.html directly. Note: with reuseExistingServer (local, non-CI runs),
// if something else is already serving on the test port (3417) this file won't exist there and the
// test will fail locally even though it passes in CI against the built `out/`.
test("404 page shows a not-found message and a link home", async ({ page }) => {
  await page.goto("/404.html", { waitUntil: "networkidle" });

  await expect(page).toHaveTitle("Page not found");
  await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible();

  const homeLink = page.getByRole("link", { name: "Back to home" });
  await expect(homeLink).toBeVisible();
  await expect(homeLink).toHaveAttribute("href", "/");
});

test("404 page has no serious automated accessibility violations", async ({ page }) => {
  await page.goto("/404.html", { waitUntil: "networkidle" });
  await page.waitForTimeout(1200);
  const scan = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();

  expect(scan.violations, JSON.stringify(scan.violations, null, 2)).toEqual([]);
});
