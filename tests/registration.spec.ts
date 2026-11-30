import { expect, test, type Page } from "@playwright/test";

const REGISTRATION_PAGE_URL = "/register.html";
const CREATE_USER_ACCOUNT = "Create Your User Account";
const PASSWORD = "TestPassword123";

function generateUniqueEmail(): string {
  return `testuser_${Date.now()}_${Math.random().toString(36).substring(7)}@test.local`;
}

async function openRegistrationPage(page: Page): Promise<void> {
  await page.goto(REGISTRATION_PAGE_URL, {
    waitUntil: "domcontentloaded",
  });
}

async function fillCredentials(
  page: Page,
  email: string,
  password: string,
): Promise<void> {
  await page.getByTestId("email-input").fill(email);
  await page.getByTestId("password-input").fill(password);
}

async function registerUser(
  page: Page,
  email: string,
  password: string,
): Promise<void> {
  await openRegistrationPage(page);
  await fillCredentials(page, email, password);
  await page.getByTestId("register-submit-btn").click();
}

test.describe("User Registration", { tag: ["@auth", "@registration"] }, () => {
  test("should display registration page with correct subtitle", async ({
    page,
  }) => {
    // Arrange
    const subtitle = page.getByTestId("register-subtitle");

    // Act
    const response = await page.goto(REGISTRATION_PAGE_URL, {
      waitUntil: "domcontentloaded",
    });

    // Assert
    expect(response?.status()).toBe(200);
    await expect(subtitle).toHaveText(CREATE_USER_ACCOUNT);
  });

  test("should register a new user successfully with valid credentials", async ({
    page,
  }) => {
    // Arrange
    const email = generateUniqueEmail();

    // Act
    await registerUser(page, email, PASSWORD);

    // Assert
    await expect(page).toHaveURL(/login\.html/);
  });

  test("should reject registration with invalid email format", async ({
    page,
  }) => {
    // Arrange
    await openRegistrationPage(page);

    // Act
    await fillCredentials(page, "not-an-email", PASSWORD);

    // Assert
    const isValid = await page
      .getByTestId("email-input")
      .evaluate((element: HTMLInputElement) => element.validity.valid);

    expect(isValid).toBe(false);
  });

  test("should reject registration with weak password", async ({ page }) => {
    // Arrange
    await openRegistrationPage(page);

    // Act
    await fillCredentials(page, generateUniqueEmail(), "12");

    // Assert
    const isValid = await page
      .getByTestId("password-input")
      .evaluate((element: HTMLInputElement) => element.validity.valid);

    expect(isValid).toBe(false);
  });

  test("should reject duplicate email registration", async ({ page }) => {
    // Arrange
    const email = generateUniqueEmail();
    await registerUser(page, email, PASSWORD);
    await page.waitForURL(/login\.html/);

    // Act
    await registerUser(page, email, PASSWORD);

    // Assert
    await expect(page.locator('div[role="alert"]').first()).toContainText(
      "already",
    );
  });

  test("should allow user to login after successful registration", async ({
    page,
  }) => {
    // Arrange
    const email = generateUniqueEmail();
    await registerUser(page, email, PASSWORD);
    await page.waitForURL(/login\.html/);

    // Act
    await fillCredentials(page, email, PASSWORD);
    await page.getByTestId("login-submit-btn").click();

    // Assert
    await expect(page).not.toHaveURL(/login\.html/);
  });
});
