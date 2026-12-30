import { defineConfig, devices } from "@playwright/test";
import { env } from "./src/config/env";

export default defineConfig({
  testDir: "./tests",
  timeout: 30000,
  expect: { timeout: 10000 },
  fullyParallel: false,
  reporter: env.CI
    ? [["github"], ["html", { open: "never" }]]
    : [["html", { open: "never" }]],
  use: {
    baseURL: env.BASE_URL,
    trace: "on",
  },
  projects: [
    {
      name: "smoke-tests",
      testMatch: "**/*.smoke.spec.ts",
      testIgnore: ["**/auth/**", "**/session/**"],
      use: { ...devices["Desktop Firefox"] },
    },
    {
      name: "independent-tests",
      testIgnore: ["**/*.smoke.spec.ts", "**/auth/**", "**/session/**"],
      use: { ...devices["Desktop Firefox"] },
    },
    {
      name: "setup",
      testMatch: "**/auth/*.setup.ts",
      use: { ...devices["Desktop Firefox"] },
    },
    {
      name: "demo-user",
      testMatch: "**/session/**/*.spec.ts",
      dependencies: ["setup"],
      use: {
        ...devices["Desktop Firefox"],
        storageState: "playwright/.auth/user.json",
      },
    },
  ],
});
