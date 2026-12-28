import { defineConfig, devices } from "@playwright/test";

const BASE_URL = "http://localhost:3100";

export default defineConfig({
  testDir: "./tests/e2e",

  fullyParallel: true,

  reporter: [["list"], ["html", { open: "never" }]],

  use: {
    baseURL: BASE_URL,
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },

  projects: [
    {
      name: "chromium",
      use: {
        ...devices["Desktop Chrome"],
        viewport: {
          width: 1440,
          height: 900,
        },
      },
    },
  ],

  webServer: {
    command: "pnpm build && pnpm start --port 3100",
    url: `${BASE_URL}/en`,
    reuseExistingServer: false,
    timeout: 180_000,
  },
});
