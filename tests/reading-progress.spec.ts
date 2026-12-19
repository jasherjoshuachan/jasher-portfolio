import { expect, test } from "@playwright/test";

test.use({ viewport: { width: 390, height: 800 } });

test("reading progress bar is labeled and tracks scroll position", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });

  const bar = page.locator('[role="progressbar"][aria-label="Reading progress"]');
  await expect(bar).toHaveAttribute("aria-valuemin", "0");
  await expect(bar).toHaveAttribute("aria-valuemax", "100");
  await expect(bar).toHaveAttribute("aria-valuenow", "0");

  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));

  await expect(bar).toHaveAttribute("aria-valuenow", "100");
});
