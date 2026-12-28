import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { loadEnvFile } from "node:process";

const envFile = resolve(__dirname, "../../.env");
if (existsSync(envFile)) {
  loadEnvFile(envFile);
}

function requiredEnv(
  name: "BASE_URL" | "USER_EMAIL" | "USER_PASSWORD" | "USER_DISPLAY_NAME",
): string {
  const value = process.env[name];
  if (!value || !value.trim()) {
    throw new Error(`Environment variable ${name} is not set or is empty`);
  }
  return value;
}

export const env = {
  get BASE_URL(): string {
    return requiredEnv("BASE_URL");
  },
  get USER_EMAIL(): string {
    return requiredEnv("USER_EMAIL");
  },
  get USER_PASSWORD(): string {
    return requiredEnv("USER_PASSWORD");
  },
  get USER_DISPLAY_NAME(): string {
    return requiredEnv("USER_DISPLAY_NAME");
  },
  get CI(): string | undefined {
    return process.env.CI;
  },
};
