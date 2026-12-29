import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { attacks } from "../src/lib/bulig";

// The test server doesn't map /bulig to bulig.html. The live host does.
const url = "/bulig.html";
const overflow = (page: Page) => page.evaluate(() => document.documentElement.scrollWidth - innerWidth);

test("each attack shows its own drawing and its record line", async ({ page }) => {
  await page.goto(url, { waitUntil: "networkidle" });
  await expect(page.locator("#panel-approve")).toBeVisible();

  for (const attack of attacks) {
    await page.getByRole("radio", { name: attack.name }).check();
    await expect(page.locator("article").filter({ visible: true })).toHaveCount(1);
    const panel = page.locator(`#panel-${attack.id}`);
    await expect(panel.getByRole("img", { name: attack.drawing })).toBeVisible();
    for (const { line } of attack.record) await expect(panel).toContainText(line);
  }
});

test("the attack that beats the filters says so", async ({ page }) => {
  await page.goto(url, { waitUntil: "networkidle" });
  await page.getByRole("radio", { name: /Gets past the filters/ }).check();
  const panel = page.locator("#panel-scramble");
  await expect(panel).toContainText("No filter did.");
  await expect(panel.locator(".is-stopped")).toHaveCount(0);
});

test("arrow keys move between attacks", async ({ page }) => {
  await page.goto(url, { waitUntil: "networkidle" });
  await page.getByRole("radio", { name: attacks[0].name }).focus();
  await page.keyboard.press("ArrowDown");
  await expect(page.locator(`#panel-${attacks[1].id}`)).toBeVisible();
});

test("replay runs the drawing again", async ({ page }) => {
  await page.goto(url, { waitUntil: "networkidle" });
  const running = () => page.locator("#stage").evaluate((el) => el.getAnimations({ subtree: true }).filter((a) => a.playState === "running").length);
  await expect.poll(running).toBe(0);
  await page.getByRole("button", { name: "Replay" }).click();
  expect(await running()).toBeGreaterThan(0);
  await expect.poll(running).toBe(0);
});

for (const [name, options] of [["reduced motion", { reducedMotion: "reduce" }], ["no JavaScript", { javaScriptEnabled: false }]] as const) {
  test(`${name}: attacks still switch and read in full`, async ({ browser, baseURL }) => {
    const context = await browser.newContext({ ...options, baseURL });
    const page = await context.newPage();
    await page.goto(url);
    await page.locator("#pick-hide").check();
    await expect(page.locator("#panel-hide")).toContainText(attacks[2].record[0].line);
    await expect(page.locator("#panel-approve")).toBeHidden();
    await expect(page.getByRole("button", { name: "Replay" })).toBeHidden();
    if (name === "reduced motion") expect(await page.locator("#stage").evaluate((el) => el.getAnimations({ subtree: true }).length)).toBe(0);
    await context.close();
  });
}

test("the headline, the picker and every whole stage fit one laptop screen", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 780 });
  await page.goto(url, { waitUntil: "networkidle" });
  for (const attack of attacks) {
    await page.locator(`#pick-${attack.id}`).check();
    expect(await page.locator("#stage").evaluate((el) => el.getBoundingClientRect().bottom), attack.id).toBeLessThanOrEqual(780);
  }
  expect(await page.evaluate(() => document.documentElement.scrollHeight)).toBeLessThanOrEqual(5 * 780);
});

test("a phone needs at most nine screens", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(url, { waitUntil: "networkidle" });
  expect(await page.evaluate(() => document.documentElement.scrollHeight)).toBeLessThanOrEqual(9 * 844);
});

for (const width of [320, 390, 768, 1024, 1280, 1920]) {
  test(`nothing runs off the side at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto(url, { waitUntil: "networkidle" });
    for (const attack of attacks) {
      await page.locator(`#pick-${attack.id}`).check();
      expect(await overflow(page), attack.id).toBeLessThanOrEqual(0);
    }
    // Names in the drawing stay readable: at least 12px on screen.
    const size = await page.locator("#panel-scramble .name").filter({ visible: true }).first().evaluate((el) => {
      const svg = (el as SVGElement).ownerSVGElement;
      return parseFloat(getComputedStyle(el).fontSize) * (svg ? svg.getBoundingClientRect().width / svg.viewBox.baseVal.width : 1);
    });
    expect(size).toBeGreaterThanOrEqual(12);
  });
}

for (const width of [390, 1440]) {
  test(`no automated accessibility violations at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(url, { waitUntil: "networkidle" });
    for (const id of ["approve", "scramble"]) {
      await page.locator(`#pick-${id}`).check();
      const scan = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
      expect(scan.violations, JSON.stringify(scan.violations, null, 2)).toEqual([]);
    }
  });
}

test("the page has its own title, address and share picture", async ({ page, request }) => {
  await page.goto(url, { waitUntil: "networkidle" });
  await expect(page.locator("h1")).toHaveText("Try to break my AI agent");
  await expect(page.getByText("AI agents write much of Bulig’s code.")).toBeVisible();
  await expect(page).toHaveTitle(/Try to break my AI agent/);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://jasherchan.truehubsolutions.com/bulig");
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", /\/bulig-og\.png$/);
  expect((await request.get("/bulig-og.png")).status()).toBe(200);
});
