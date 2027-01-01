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

// Without JavaScript the DOM is exactly what the built HTML sends; with it, what a rendering crawler sees.
for (const javaScriptEnabled of [false, true]) {
  test.describe(`search and share tags, JavaScript ${javaScriptEnabled ? "on" : "off"}`, () => {
    test.use({ javaScriptEnabled });

    // The export writes the same page under both names.
    for (const path of ["/404.html", "/_not-found.html"]) {
      test(`${path} sends noindex only and none of the home page's tags`, async ({ page }) => {
        const response = await page.goto(path, { waitUntil: "networkidle" });
        expect(response?.status()).toBe(200);
        await expect(page).toHaveTitle("Page not found");

        const robots = page.locator('meta[name="robots"]');
        await expect(robots).toHaveCount(1);
        await expect(robots).toHaveAttribute("content", "noindex");
        await expect(page.locator('meta[name="googlebot"]')).toHaveCount(0);

        await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);
        await expect(page.locator('meta[property^="og:"]')).toHaveCount(0);
        await expect(page.locator('meta[name^="twitter:"]')).toHaveCount(0);
      });
    }

    for (const { path, url } of [
      { path: "/", url: "https://jasherchan.truehubsolutions.com" },
      { path: "/bulig.html", url: "https://jasherchan.truehubsolutions.com/bulig" },
    ]) {
      test(`${path} stays indexable with its own canonical and og:url`, async ({ page }) => {
        await page.goto(path, { waitUntil: "networkidle" });

        for (const name of ["robots", "googlebot"]) {
          const tag = page.locator(`meta[name="${name}"]`);
          await expect(tag).toHaveCount(1);
          await expect(tag).toHaveAttribute("content", "index, follow");
        }
        await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", url);
        await expect(page.locator('meta[property="og:url"]')).toHaveAttribute("content", url);
      });
    }
  });
}
