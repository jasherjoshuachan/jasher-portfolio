import { expect, test } from "@playwright/test";

async function scrollToTopButton(page: import("@playwright/test").Page) {
  await page.addInitScript(() => {
    const original = window.scrollTo.bind(window);
    (window as unknown as { __lastScrollBehavior?: string }).__lastScrollBehavior =
      undefined;
    window.scrollTo = ((...args: unknown[]) => {
      const options = args[0];
      if (typeof options === "object" && options !== null) {
        (window as unknown as { __lastScrollBehavior?: string }).__lastScrollBehavior =
          (options as ScrollToOptions).behavior;
      }
      return (original as (...args: unknown[]) => void)(...args);
    }) as typeof window.scrollTo;
  });

  await page.goto("/", { waitUntil: "networkidle" });
  await page.evaluate(() => window.scrollTo(0, 500));

  const button = page.getByLabel("Scroll to top");
  await expect(button).toBeVisible();
  return button;
}

test("scrolls instantly when reduced motion is preferred", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const button = await scrollToTopButton(page);

  await button.click();

  const behavior = await page.evaluate(
    () => (window as unknown as { __lastScrollBehavior?: string }).__lastScrollBehavior,
  );
  expect(behavior).toBe("auto");
});

test("scrolls smoothly when reduced motion is not preferred", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  const button = await scrollToTopButton(page);

  await button.click();

  const behavior = await page.evaluate(
    () => (window as unknown as { __lastScrollBehavior?: string }).__lastScrollBehavior,
  );
  expect(behavior).toBe("smooth");
});

test("the button has an explicit button type", async ({ page }) => {
  const button = await scrollToTopButton(page);

  await expect(button).toHaveAttribute("type", "button");
});
