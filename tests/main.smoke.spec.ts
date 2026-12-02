import { expect, test } from "@playwright/test";
import { DocsPage } from "../src/page-objects/DocsPage";
import { HomePage } from "../src/page-objects/HomePage";
import { LoginPage } from "../src/page-objects/LoginPage";
import { RegistrationPage } from "../src/page-objects/RegistrationPage";
import { SwaggerPage } from "../src/page-objects/SwaggerPage";

const USER_LOGIN_SUBTITLE = "User Login & Account Access";
const CREATE_USER_ACCOUNT = "Create Your User Account";
const API_EXPLORER = "API Explorer";
const SYSTEM_GUIDE_API_REFERENCE = "System Guide & API Reference";

test(
  "displays the Rolnopol homepage",
  { tag: ["@smoke", "@public"] },
  async ({ page }) => {
    // Arrange
    const homePage = new HomePage(page);

    // Act
    await homePage.goto();

    // Assert
    await expect(homePage.heading).toHaveText("Welcome to Rolnopol");
  },
);

test(
  "displays the login page",
  { tag: ["@smoke", "@auth"] },
  async ({ page }) => {
    // Arrange
    const loginPage = new LoginPage(page);

    // Act
    const response = await loginPage.goto();

    // Assert
    expect(response?.status()).toBe(200);
    await expect(loginPage.subtitle).toHaveText(USER_LOGIN_SUBTITLE);
  },
);

test(
  "displays the registration page",
  { tag: ["@smoke", "@auth"] },
  async ({ page }) => {
    // Arrange
    const registrationPage = new RegistrationPage(page);

    // Act
    const response = await registrationPage.goto();

    // Assert
    expect(response?.status()).toBe(200);
    await expect(registrationPage.subtitle).toHaveText(CREATE_USER_ACCOUNT);
  },
);

test(
  "displays the Swagger API explorer link",
  { tag: ["@smoke", "@public"] },
  async ({ page }) => {
    // Arrange
    const swaggerPage = new SwaggerPage(page);

    // Act
    const response = await swaggerPage.goto();

    // Assert
    expect(response?.status()).toBe(200);
    await expect(swaggerPage.apiExplorerLink).toHaveText(API_EXPLORER);
  },
);

test(
  "displays the documentation page",
  { tag: ["@smoke", "@public"] },
  async ({ page }) => {
    // Arrange
    const docsPage = new DocsPage(page);

    // Act
    const response = await docsPage.goto();

    // Assert
    expect(response?.status()).toBe(200);
    await expect(docsPage.header).toContainText(SYSTEM_GUIDE_API_REFERENCE);
  },
);
