import { expect, test } from "@playwright/test";

test("home page has lang, description, icon, and og:image metadata", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });

  await expect(page.locator("html")).toHaveAttribute("lang", "en");

  await expect(page.locator('meta[name="description"]')).toHaveAttribute(
    "content",
    /.+/,
  );

  await expect(page.locator('link[rel="icon"]').first()).toBeAttached();

  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
    "content",
    /.+/,
  );
});
