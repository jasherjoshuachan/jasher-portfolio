import { expect, test } from "@playwright/test";
import { path, person, proofs, publicWork, references } from "../src/lib/data";

const pageHeight = () => document.documentElement.scrollHeight;

test("the whole dashboard fits one laptop screen", async ({ page }) => {
  // 1440x780 is what a browser leaves on a 1440x900 laptop.
  await page.setViewportSize({ width: 1440, height: 780 });
  await page.goto("/", { waitUntil: "networkidle" });

  expect(await page.evaluate(pageHeight)).toBeLessThanOrEqual(780);
  const rail = await page.locator("header").evaluate((el) => el.scrollHeight - el.clientHeight);
  expect(rail).toBeLessThanOrEqual(0);
});

test("a phone needs at most four screens", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/", { waitUntil: "networkidle" });

  expect(await page.evaluate(pageHeight)).toBeLessThanOrEqual(4 * 844);
});

for (const width of [320, 390, 768, 1024, 1280, 1920]) {
  test(`nothing runs off the side at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/", { waitUntil: "networkidle" });

    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
    await expect(page.getByRole("link", { name: "Book a call" }).filter({ visible: true })).toHaveCount(1);
    await expect(page.getByRole("link", { name: person.email })).toBeVisible();
  });
}

test("each proof row opens its detail and closes the one before", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });

  for (const proof of proofs) {
    await page.locator("summary", { hasText: proof.problem }).click();
    await expect(page.getByText(proof.checked)).toBeVisible();
    await expect(page.locator("details[open]")).toHaveCount(1);
    await expect(page.locator("details[open] figure")).toHaveCount(proof.evidence ? 1 : 0);
    if (proof.link) await expect(page.locator("details[open] a")).toHaveAttribute("href", proof.link.href);
  }
});

for (const [width, file] of [[390, "whatsapp-workflow-phone"], [1440, "whatsapp-workflow"]] as const) {
  test(`opened rows fit and the workflow picture loads at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/", { waitUntil: "networkidle" });

    for (const proof of proofs) {
      await page.locator("summary", { hasText: proof.problem }).click();
      await expect(page.getByText(proof.checked)).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
    }

    const picture = page.locator("details[open] figure img").filter({ visible: true });
    await expect(picture).toHaveCount(1);
    await expect(picture).toHaveAttribute("src", `/${file}.webp`);
    await expect.poll(() => picture.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  });
}

test("references, path and public work are on the page", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });

  for (const r of references) await expect(page.getByText(r.name)).toBeVisible();
  for (const s of path) await expect(page.getByText(s.role).filter({ visible: true }).first()).toBeVisible();
  for (const w of publicWork) await expect(page.getByRole("link", { name: w.name })).toHaveAttribute("href", w.href);
});
