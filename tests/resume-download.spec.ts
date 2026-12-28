import { expect, test } from "@playwright/test";
import { person } from "../src/lib/data";

const downloads = [
  { name: "Resume PDF", href: person.resume.pdf, magic: "%PDF" },
  { name: "Resume in Word", href: person.resume.word, magic: "PK" },
];

for (const { name, href, magic } of downloads) {
  test(`${name} downloads a real file`, async ({ page, request }) => {
    await page.goto("/", { waitUntil: "networkidle" });

    const link = page.getByRole("link", { name }).filter({ visible: true });
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute("href", href);

    const response = await request.get(href);
    expect(response.status()).toBe(200);
    expect((await response.body()).subarray(0, magic.length).toString()).toBe(magic);
  });
}

test("the page shows no phone number or home address", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });

  await expect(page.locator('a[href^="tel:"]')).toHaveCount(0);
  expect(await page.content()).not.toMatch(/\+63|Bacolod|telephone/);
});
