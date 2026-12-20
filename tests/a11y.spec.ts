import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("home page has no serious automated accessibility violations", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  await page.waitForTimeout(1200);
  const scan = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();

  expect(scan.violations, JSON.stringify(scan.violations, null, 2)).toEqual([]);
});

test("active sidebar nav link is marked with aria-current", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  await page.waitForTimeout(1200);

  // Scoped to the desktop sidebar: MobileNav marks its own active link too, and it stays in the DOM (hidden) at this width.
  const current = page.locator('nav.sid-nav a[aria-current="true"]');
  await expect(current).toHaveCount(1);
  await expect(current).toContainText("About");
});
