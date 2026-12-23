import { expect, test } from "@playwright/test";
import { LoginPage } from "../src/page-objects/LoginPage";
import { RegistrationPage } from "../src/page-objects/RegistrationPage";
import { createUser } from "../src/models/UserFactory";
import { generateUniqueEmail } from "./helpers/test-data";

const CREATE_USER_ACCOUNT = "Create Your User Account";
const PASSWORD = "TestPassword123";

test.describe("User Registration", { tag: ["@auth", "@registration"] }, () => {
  test("should display registration page with correct subtitle", async ({
    page,
  }) => {
    // Arrange
    const registrationPage = new RegistrationPage(page);

    // Act
    const response = await registrationPage.goto({
      waitUntil: "domcontentloaded",
    });

    // Assert
    expect(response?.status()).toBe(200);
    await expect(registrationPage.subtitle).toHaveText(CREATE_USER_ACCOUNT);
  });

  test("should register a new user successfully with valid credentials", async ({
    page,
  }) => {
    // Arrange
    const registrationPage = new RegistrationPage(page);
    const email = generateUniqueEmail();

    // Act
    await registrationPage.register(email, PASSWORD);

    // Assert
    await expect(page).toHaveURL(/login\.html/);
  });

  test("should reject registration with invalid email format", async ({
    page,
  }) => {
    // Arrange
    const registrationPage = new RegistrationPage(page);

    // Act
    await registrationPage.goto({ waitUntil: "domcontentloaded" });
    await registrationPage.fillCredentials("not-an-email", PASSWORD);

    // Assert
    const isValid = await registrationPage.isEmailValid();

    expect(isValid).toBe(false);
  });

  test("should reject registration with weak password", async ({ page }) => {
    // Arrange
    const registrationPage = new RegistrationPage(page);

    // Act
    await registrationPage.goto({ waitUntil: "domcontentloaded" });
    await registrationPage.fillCredentials(generateUniqueEmail(), "12");

    // Assert
    const isValid = await registrationPage.isPasswordValid();

    expect(isValid).toBe(false);
  });

  test("should reject registration with missing password", async ({ page }) => {
    // Arrange
    const registrationPage = new RegistrationPage(page);

    // Act
    await registrationPage.goto({ waitUntil: "domcontentloaded" });
    await registrationPage.fillCredentials(generateUniqueEmail(), "");
    await registrationPage.submit();

    // Assert
    const isValid = await registrationPage.isPasswordValid();

    expect(isValid).toBe(false);
    await expect(page).toHaveURL(/register\.html/);
    await expect(registrationPage.alert).toHaveText("Password is required");
    await expect(registrationPage.alert).toBeVisible();
  });

  test("should reject duplicate email registration", async ({ page }) => {
    // Arrange
    const registrationPage = new RegistrationPage(page);
    const email = generateUniqueEmail();
    await registrationPage.register(email, PASSWORD);
    await registrationPage.waitForLoginRedirect();

    // Act
    await registrationPage.register(email, PASSWORD);

    // Assert
    await expect(registrationPage.alert.first()).toContainText("already");
  });

  test("should allow user to login after successful registration", async ({
    page,
  }) => {
    // Arrange
    const registrationPage = new RegistrationPage(page);
    const loginPage = new LoginPage(page);
    const user = createUser({
      email: generateUniqueEmail(),
      password: PASSWORD,
    });
    await registrationPage.register(user.email, user.password);
    await registrationPage.waitForLoginRedirect();

    // Act
    await loginPage.fillCredentials(user.email, user.password);
    await loginPage.submit();

    // Assert
    await expect(page).not.toHaveURL(/login\.html/);
  });
});
