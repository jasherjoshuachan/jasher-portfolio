import { expect, test, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { proofs } from "../src/lib/data";

async function expectNoViolations(page: Page) {
  const scan = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();

  expect(scan.violations, JSON.stringify(scan.violations, null, 2)).toEqual([]);
}

test("home page has no serious automated accessibility violations", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  await page.waitForTimeout(1200);
  await expectNoViolations(page);
});

/** Evidence that is drawn twice: the version for phones, then the one for wide screens. */
const drawings = {
  attack: [".narrow", ".wide"],
  workflow: ['img[src="/whatsapp-workflow-phone.webp"]', 'img[src="/whatsapp-workflow.webp"]'],
};

// A test per row and width, so a violation in one never hides the others.
for (const [width, height] of [[390, 844], [1440, 1000]]) {
  for (const proof of proofs) {
    test(`opened proof row "${proof.problem}" has no serious automated accessibility violations at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      await page.goto("/", { waitUntil: "networkidle" });
      await expect(page.locator("details")).toHaveCount(proofs.length);

      const row = page.locator("details", { has: page.locator("summary").getByText(proof.problem, { exact: true }) });
      await row.locator("summary").click();
      await expect(row).toHaveAttribute("open");
      await expect(page.locator("details[open]")).toHaveCount(1);

      // The hover tint is a pseudo-element, and axe won't judge the contrast of text on one.
      await page.mouse.move(0, 0);
      await expect(page.locator("summary:hover")).toHaveCount(0);
      // Scan the row as it ends up, not halfway through its slide or colour change.
      await expect
        .poll(() => page.evaluate(() => document.getAnimations().filter((a) => a.playState !== "finished").length))
        .toBe(0);

      await expect(row.getByText(proof.checked)).toBeVisible();
      if (proof.evidence === "attack" || proof.evidence === "workflow") {
        const [phone, wide] = drawings[proof.evidence];
        await expect(row.locator(width < 640 ? phone : wide)).toBeVisible();
        await expect(row.locator(width < 640 ? wide : phone)).toBeHidden();
      }

      await expectNoViolations(page);
    });
  }
}
