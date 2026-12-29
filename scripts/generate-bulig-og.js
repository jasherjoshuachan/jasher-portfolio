/**
 * Share picture for /bulig, taken from the page's own drawing so the two can't drift apart.
 * Build first (npm run build), then: npm run generate:bulig-og
 * Output: public/bulig-og.png (1200x630)
 */
const { chromium } = require("@playwright/test");
const { spawn } = require("child_process");
const path = require("path");

const root = path.join(__dirname, "..");
const port = 3433;

(async () => {
  const server = spawn("python3", ["-m", "http.server", String(port), "--bind", "127.0.0.1", "-d", path.join(root, "out")], { stdio: "ignore" });
  let browser;
  try {
    await new Promise((resolve) => setTimeout(resolve, 800));
    browser = await chromium.launch();
    const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, reducedMotion: "reduce" });
    await page.goto(`http://127.0.0.1:${port}/bulig.html`, { waitUntil: "networkidle" });
    await page.evaluate(() => {
      const heading = document.querySelector("h1");
      const drawing = document.querySelector("#panel-approve .wide svg");
      const by = document.createElement("p");
      by.textContent = "Bulig, an open source agent by Jasher Joshua A. Chan";
      by.style.cssText = "font-size:26px;color:var(--color-text-muted);margin:14px 0 26px";
      heading.style.cssText = "font-size:76px;margin:0";
      const card = document.createElement("div");
      card.style.cssText = "position:fixed;inset:0;background:white;padding:56px 60px 0";
      card.append(heading, by, drawing);
      document.body.replaceChildren(card);
    });
    await page.screenshot({ path: path.join(root, "public", "bulig-og.png") });
  } finally {
    await browser?.close();
    server.kill();
  }
})().catch((error) => { console.error(error); process.exit(1); });
