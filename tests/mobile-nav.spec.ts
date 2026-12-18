import { expect, test } from "@playwright/test";

test.use({ viewport: { width: 390, height: 800 } });

test("mobile nav exposes a named landmark and the active link", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });

  const nav = page.locator('nav[aria-label="Sections"]');
  await expect(nav).toBeVisible();

  const aboutLink = nav.locator('a[href="#about"]');
  await expect(aboutLink).toHaveAttribute("aria-current", "true");

  await expect(nav.locator("a[aria-current]")).toHaveCount(1);
});
