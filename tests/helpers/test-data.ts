export function generateUniqueEmail(): string {
  return `testuser_${Date.now()}_${Math.random().toString(36).substring(7)}@test.local`;
}
