import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "tests",
  use: {
    baseURL: process.env.BASE_URL || "http://localhost:3000",
    trace: "retain-on-failure",
  },
  timeout: 45000,
  expect: { timeout: 8000 },
  workers: 2,
  projects: [
    { name: "Chromium", use: { browserName: "chromium" } },
    {
      name: "WebKit",
      use: {
        browserName: "webkit",
        viewport: { width: 390, height: 844 },
        hasTouch: true,
      },
    },
  ],
});
