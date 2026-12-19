import { expect, test } from "@playwright/test";
import { caseStudies } from "../src/lib/data";

test("work section lists every case study", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });

  const work = page.locator("#work");

  await expect(work.locator("p", { hasText: /^Case Study \d+$/ })).toHaveCount(caseStudies.length);

  for (const cs of caseStudies) {
    await expect(work.getByRole("heading", { name: cs.client, exact: true })).toBeVisible();
  }
});
