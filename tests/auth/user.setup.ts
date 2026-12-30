import { expect, test as setup } from "@playwright/test";
import { getConfiguredDemoUser } from "../../src/models/UserFactory";
import { LoginPage } from "../../src/page-objects/LoginPage";
import { ProfilePage } from "../../src/page-objects/ProfilePage";

setup("authenticate the configured demo user", { tag: ["@auth"] }, async ({
  page,
}) => {
  // Arrange
  const user = getConfiguredDemoUser();
  const loginPage = new LoginPage(page);
  const profilePage = new ProfilePage(page, user.displayName);

  // Act
  await loginPage.goto();
  await loginPage.fillCredentials(user.email, user.password);
  await loginPage.submit();

  // Assert
  await expect(page).toHaveURL(/\/profile\.html$/);
  await expect(profilePage.profileName).toBeVisible();
  await page.context().storageState({ path: "playwright/.auth/user.json" });
});
