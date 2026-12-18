import { expect, test } from "@playwright/test";

test("pressing Escape closes the resume modal", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });

  await page.getByRole("button", { name: "Request Resume" }).click();

  const closeButton = page.getByLabel("Close");
  await expect(closeButton).toBeVisible();

  await page.keyboard.press("Escape");

  await expect(closeButton).toHaveCount(0);
});
