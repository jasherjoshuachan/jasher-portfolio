import { expect, test } from "@playwright/test";

test("sitemap.xml is statically generated and lists the home page", async ({ request }) => {
  const response = await request.get("/sitemap.xml");
  expect(response.status()).toBe(200);

  const body = await response.text();
  expect(body).toContain("jasherchan.truehubsolutions.com");
});
