import { expect, test } from "@playwright/test";

test.use({ viewport: { width: 1280, height: 1000 } });

const expectedLinks = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

test("sidebar has the five section links and each points at a real section", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });

  const nav = page.locator("nav.sid-nav");
  const links = nav.locator("a");
  await expect(links).toHaveCount(5);

  for (const { label, href } of expectedLinks) {
    const link = nav.locator("a", { hasText: label });
    await expect(link).toHaveAttribute("href", href);
    await expect(page.locator(href)).toHaveCount(1);
  }
});

test("clicking Contact brings the contact section into view", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });

  const nav = page.locator("nav.sid-nav");
  await nav.locator("a", { hasText: "Contact" }).click();

  await expect(page.locator("#contact")).toBeInViewport();
});
