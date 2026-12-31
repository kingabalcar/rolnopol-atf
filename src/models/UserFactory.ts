import type { User } from "./User";
import { env } from "../config/env";

export function buildTestUser(
  overrides: Partial<User> & Pick<User, "displayName">,
): User {
  const displayName = overrides.displayName;
  if (!displayName || !displayName.trim()) {
    throw new Error("Pass a non-empty displayName to buildTestUser");
  }

  const email = overrides.email ?? env.EMPTY_USER_EMAIL;
  const password = overrides.password ?? env.EMPTY_USER_PASSWORD;

  if (!email.trim()) {
    throw new Error("Set EMPTY_USER_EMAIL or pass an email to buildTestUser");
  }

  if (!password.trim()) {
    throw new Error("Set EMPTY_USER_PASSWORD or pass a password to buildTestUser");
  }

  return { email, password, displayName };
}

export function getConfiguredDemoUser(): User {
  return buildTestUser(env.DEMO_USER);
}
