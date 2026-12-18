import { expect, test } from "@playwright/test";

test("robots.txt allows all crawlers and points to the sitemap", async ({ request }) => {
  const response = await request.get("/robots.txt");
  expect(response.status()).toBe(200);

  const body = await response.text();
  expect(body).toMatch(/user-agent:\s*\*/i);
  expect(body).toMatch(/allow:\s*\//i);
  expect(body).toMatch(/sitemap:\s*https:\/\/jasherchan\.truehubsolutions\.com\/sitemap\.xml/i);
});
