import { expect, test } from "@playwright/test";

test("home page has exactly one h1, a non-empty title, and a canonical link", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });

  await expect(page.locator("h1")).toHaveCount(1);

  await expect(page).toHaveTitle(/.+/);

  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    "https://jasherchan.truehubsolutions.com",
  );
});
