import { expect, test } from "@playwright/test";
import { person } from "../src/lib/data";

const downloads = [
  { name: "Download Resume", href: person.resume.pdf, magic: "%PDF" },
  { name: "Get the Word version", href: person.resume.word, magic: "PK" },
];

for (const { name, href, magic } of downloads) {
  test(`${name} downloads a real file`, async ({ page, request }) => {
    await page.goto("/", { waitUntil: "networkidle" });

    const link = page.getByRole("link", { name });
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute("href", href);

    const response = await request.get(href);
    expect(response.status()).toBe(200);
    expect((await response.body()).subarray(0, magic.length).toString()).toBe(magic);
  });
}

for (const viewport of [{ width: 390, height: 664 }, { width: 1280, height: 720 }]) {
  test(`both resume links and the email fit at ${viewport.width}x${viewport.height}`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await page.goto("/", { waitUntil: "networkidle" });

    for (const { name } of downloads) await expect(page.getByRole("link", { name })).toBeVisible();
    await expect(page.locator("aside a[href^='mailto:']")).toBeInViewport({ ratio: 1 });
  });
}

test("the page shows no phone number or home address", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });

  await expect(page.locator('a[href^="tel:"]')).toHaveCount(0);
  expect(await page.content()).not.toMatch(/\+63|Bacolod|telephone/);
});
