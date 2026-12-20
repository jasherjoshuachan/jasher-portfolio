import { defineConfig } from "@playwright/test";

// Its own port, not 3000: on a dev machine 3000 is often taken (next dev, a VM port forward), and with
// reuseExistingServer a local run would then test whatever answers there instead of the built site.
const PORT = 3417;

export default defineConfig({
  testDir: "./tests",
  timeout: 30_000,
  use: {
    baseURL: process.env.PLAYWRIGHT_BASE_URL ?? `http://127.0.0.1:${PORT}`,
    channel: process.env.PLAYWRIGHT_CHANNEL,
    browserName: "chromium",
    viewport: { width: 1440, height: 1000 },
    colorScheme: "light",
  },
  webServer: process.env.PLAYWRIGHT_BASE_URL
    ? undefined
    : {
        command:
          `NEXT_PUBLIC_N8N_RESUME_WEBHOOK=https://example.com/webhook/ci-placeholder npm run build && python3 -m http.server ${PORT} -d out`,
        url: `http://127.0.0.1:${PORT}`,
        reuseExistingServer: !process.env.CI,
      },
});
