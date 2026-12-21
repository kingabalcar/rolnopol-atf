import { expect, test } from "@playwright/test";
import { HomePage } from "../src/page-objects/HomePage";
import { LoginPage } from "../src/page-objects/LoginPage";
import { ProfilePage } from "../src/page-objects/ProfilePage";

const EMAIL = "emptyuser@rolnopol.demo.pl";
const PASSWORD = "demoPass123";

test.describe("User Profile", { tag: ["@auth"] }, () => {
  test("should log in, display profile sections, and log out", async ({
    page,
  }) => {
    // Arrange
    const homePage = new HomePage(page);
    const loginPage = new LoginPage(page);
    const profilePage = new ProfilePage(page);

    // Act
    await loginPage.goto();
    await loginPage.fillCredentials(EMAIL, PASSWORD);
    await loginPage.submit();
    await expect.soft(page).toHaveURL(/\/profile\.html$/);

    await profilePage.profileInformationHeading.waitFor({ state: "visible" });
    await expect.soft(profilePage.profileInformationHeading).toBeVisible();
    await expect.soft(profilePage.updateProfileHeading).toBeVisible();
    await expect.soft(profilePage.dangerZoneHeading).toBeVisible();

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
