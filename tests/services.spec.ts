import { expect, test } from "@playwright/test";
import { services } from "../src/lib/data";

test("services section lists every service", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });

  const section = page.locator("#services");

  await expect(section.getByRole("heading", { level: 3 })).toHaveCount(services.length);

  for (const s of services) {
    await expect(section.getByRole("heading", { name: s.title, exact: true })).toBeVisible();
  }
});
