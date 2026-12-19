import { expect, test } from "@playwright/test";

test("scroll-to-top button appears after scrolling and returns to top on click", async ({
  page,
}) => {
  await page.goto("/", { waitUntil: "networkidle" });

  const button = page.getByLabel("Scroll to top");
  await expect(button).toHaveCount(0);

  await page.mouse.wheel(0, 600);
  await expect(button).toBeVisible();

  await button.click();

  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
  await expect(button).toHaveCount(0);
});
