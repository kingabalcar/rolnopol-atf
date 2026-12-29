import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { loadEnvFile } from "node:process";

const envFile = resolve(__dirname, "../../.env");
if (existsSync(envFile)) {
  loadEnvFile(envFile);
}

function requiredEnv(
  name:
    | "BASE_URL"
    | "EMPTY_USER_EMAIL"
    | "EMPTY_USER_PASSWORD"
    | "EMPTY_USER_DISPLAY_NAME"
    | "DEMO_USER_EMAIL"
    | "DEMO_USER_PASSWORD"
    | "DEMO_USER_DISPLAY_NAME",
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
  get EMPTY_USER_EMAIL(): string {
    return requiredEnv("EMPTY_USER_EMAIL");
  },
  get EMPTY_USER_PASSWORD(): string {
    return requiredEnv("EMPTY_USER_PASSWORD");
  },
  get EMPTY_USER_DISPLAY_NAME(): string {
    return requiredEnv("EMPTY_USER_DISPLAY_NAME");
  },
  get DEMO_USER_EMAIL(): string {
    return requiredEnv("DEMO_USER_EMAIL");
  },
  get DEMO_USER_PASSWORD(): string {
    return requiredEnv("DEMO_USER_PASSWORD");
  },
  get DEMO_USER_DISPLAY_NAME(): string {
    return requiredEnv("DEMO_USER_DISPLAY_NAME");
  },
  get DEMO_USER(): { email: string; password: string; displayName: string } {
    return {
      email: this.DEMO_USER_EMAIL,
      password: this.DEMO_USER_PASSWORD,
      displayName: this.DEMO_USER_DISPLAY_NAME,
    };
  },
  get CI(): string | undefined {
    return process.env.CI;
  },
};
