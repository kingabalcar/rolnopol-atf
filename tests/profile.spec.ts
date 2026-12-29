import { expect, test } from "@playwright/test";
import { HomePage } from "../src/page-objects/HomePage";
import { LoginPage } from "../src/page-objects/LoginPage";
import { ProfilePage } from "../src/page-objects/ProfilePage";
import {
  buildTestUser,
  getConfiguredDemoUser,
} from "../src/models/UserFactory";
import { env } from "../src/config/env";

test.describe("User Profile", { tag: ["@auth"] }, () => {
  test("should log in as the configured demo user", async ({ page }) => {
    // Arrange
    const loginPage = new LoginPage(page);
    const user = getConfiguredDemoUser();
    const profilePage = new ProfilePage(page, user.displayName);

    // Act
    await loginPage.goto();
    await loginPage.fillCredentials(user.email, user.password);
    await loginPage.submit();

    // Assert
    await expect(page).toHaveURL(/\/profile\.html$/);
    await expect(profilePage.profileName).toBeVisible();
  });

  test("should log in, display profile sections, and log out", async ({
    page,
  }) => {
    // Arrange
    const homePage = new HomePage(page);
    const loginPage = new LoginPage(page);
    const user = buildTestUser({ displayName: env.EMPTY_USER_DISPLAY_NAME });
    const profilePage = new ProfilePage(page, user.displayName);

    // Act
    await loginPage.goto();
    await loginPage.fillCredentials(user.email, user.password);
    await loginPage.submit();
    await expect.soft(page).toHaveURL(/\/profile\.html$/);

    await expect.soft(profilePage.profileInformationHeading).toBeVisible();
    await expect.soft(profilePage.updateProfileHeading).toBeVisible();
    await expect.soft(profilePage.dangerZoneHeading).toBeVisible();
    await expect.soft(profilePage.profileName).toHaveText(user.displayName);

    await homePage.goto();
    await homePage.logoutButton.waitFor({ state: "visible" });
    await homePage.logout();

    // Assert
    await expect.soft(page).toHaveURL("/");
    await expect.soft(homePage.heading).toBeVisible();
    await expect.soft(homePage.logoutButton).toBeHidden();
    await expect.soft(homePage.loginLink).toBeVisible();
  });
});
