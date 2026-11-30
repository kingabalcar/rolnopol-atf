import { expect, test } from "@playwright/test";

const WELCOME_TO_ROLNOPOL = "Welcome to Rolnopol";
const USER_LOGIN_SUBTITLE = "User Login & Account Access";
const CREATE_USER_ACCOUNT = "Create Your User Account";
const API_EXPLORER = "API Explorer";
const SYSTEM_GUIDE_API_REFERENCE = "System Guide & API Reference";

test(
  "displays the Rolnopol homepage",
  { tag: ["@smoke", "@public"] },
  async ({ page }) => {
    // Arrange
    const heading = page.getByRole("heading", {
      name: WELCOME_TO_ROLNOPOL,
    });

    // Act
    await page.goto("/");

    // Assert
    await expect(heading).toHaveText(WELCOME_TO_ROLNOPOL);
  },
);

test(
  "displays the login page",
  { tag: ["@smoke", "@auth"] },
  async ({ page }) => {
    // Arrange
    const subtitle = page.getByTestId("login-subtitle");

    // Act
    const response = await page.goto("/login.html");

    // Assert
    expect(response?.status()).toBe(200);
    await expect(subtitle).toHaveText(USER_LOGIN_SUBTITLE);
  },
);

test(
  "displays the registration page",
  { tag: ["@smoke", "@auth"] },
  async ({ page }) => {
    // Arrange
    const subtitle = page.getByTestId("register-subtitle");

    // Act
    const response = await page.goto("/register.html");

    // Assert
    expect(response?.status()).toBe(200);
    await expect(subtitle).toHaveText(CREATE_USER_ACCOUNT);
  },
);

test(
  "displays the Swagger API explorer link",
  { tag: ["@smoke", "@public"] },
  async ({ page }) => {
    // Arrange
    const apiExplorerLink = page.getByTestId("nav-api-explorer");

    // Act
    const response = await page.goto("/swagger.html", {
      waitUntil: "domcontentloaded",
    });

    // Assert
    expect(response?.status()).toBe(200);
    await expect(apiExplorerLink).toHaveText(API_EXPLORER);
  },
);

test(
  "displays the documentation page",
  { tag: ["@smoke", "@public"] },
  async ({ page }) => {
    // Arrange
    const docsHeader = page.getByTestId("docs-header");

    // Act
    const response = await page.goto("/docs.html");

    // Assert
    expect(response?.status()).toBe(200);
    await expect(docsHeader).toContainText(SYSTEM_GUIDE_API_REFERENCE);
  },
);
