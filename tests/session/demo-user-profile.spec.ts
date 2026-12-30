import { expect, test } from "@playwright/test";
import { env } from "../../src/config/env";
import { ProfilePage } from "../../src/page-objects/ProfilePage";

test(
  "displays the configured demo user's profile in an authenticated session",
  { tag: ["@auth"] },
  async ({ page }) => {
    // Arrange
    const profilePage = new ProfilePage(page, env.DEMO_USER_DISPLAY_NAME);

    // Act
    await profilePage.goto();

    // Assert
    await expect(page).toHaveURL(/\/profile\.html$/);
    await expect(profilePage.profileName).toBeVisible();
  },
);
