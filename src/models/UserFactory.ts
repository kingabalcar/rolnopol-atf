import type { User } from "./User";
import { env } from "../config/env";

export function createUser(
  overrides: Partial<User> & Pick<User, "displayName">,
): User {
  const displayName = overrides.displayName;
  if (!displayName || !displayName.trim()) {
    throw new Error("Pass a non-empty displayName to createUser");
  }

  const email = overrides.email ?? env.USER_EMAIL;
  const password = overrides.password ?? env.USER_PASSWORD;

  if (!email.trim()) {
    throw new Error("Set USER_EMAIL or pass an email to createUser");
  }

  if (!password.trim()) {
    throw new Error("Set USER_PASSWORD or pass a password to createUser");
  }

  return { email, password, displayName };
}
