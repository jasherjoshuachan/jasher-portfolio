import { expect, test } from "@playwright/test";

test("request resume modal exposes dialog semantics", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  await page.waitForTimeout(1200);

  await page.getByRole("button", { name: "Request Resume" }).click();

  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await expect(dialog).toHaveAttribute("aria-modal", "true");
  await expect(dialog).toHaveAccessibleName("Request Resume");
});
