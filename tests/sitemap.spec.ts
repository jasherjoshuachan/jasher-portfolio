import { expect, test } from "@playwright/test";

test("sitemap.xml is statically generated and lists both pages", async ({ request }) => {
  const response = await request.get("/sitemap.xml");
  expect(response.status()).toBe(200);

  const body = await response.text();
  expect(body).toContain("https://jasherchan.truehubsolutions.com</loc>");
  expect(body).toContain("https://jasherchan.truehubsolutions.com/bulig</loc>");
});
