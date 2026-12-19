import { expect, test } from "@playwright/test";

test.use({ viewport: { width: 390, height: 800 } });

test("mobile identity bar is hidden at top and visible after scrolling past 180px", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });

  const bar = page.locator("div.z-40.md\\:hidden");
  await expect(bar).toHaveCount(1);

  await expect(bar).toHaveCSS("opacity", "0");

  await page.evaluate(() => window.scrollTo(0, 300));
  await expect(bar).toHaveCSS("opacity", "1");
});
