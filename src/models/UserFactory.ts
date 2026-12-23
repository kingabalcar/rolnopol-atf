import type { User } from "./User";

export function createUser(overrides: Partial<User> = {}): User {
  const email = overrides.email ?? process.env.USER_EMAIL;
  const password = overrides.password ?? process.env.USER_PASSWORD;

  if (!email) {
    throw new Error("Set USER_EMAIL or pass an email to createUser");
  }

  if (!password) {
    throw new Error("Set USER_PASSWORD or pass a password to createUser");
  }

  return { email, password };
}
