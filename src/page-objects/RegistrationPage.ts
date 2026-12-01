import { type Locator, type Page } from "@playwright/test";
import { BasePage } from "./BasePage";

const REGISTRATION_PAGE_URL = "/register.html";

export class RegistrationPage extends BasePage {
  readonly subtitle: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly submitButton: Locator;
  readonly alert: Locator;

  constructor(page: Page) {
    super(page, REGISTRATION_PAGE_URL);
    this.subtitle = page.getByTestId("register-subtitle");
    this.emailInput = page.getByTestId("email-input");
    this.passwordInput = page.getByTestId("password-input");
    this.submitButton = page.getByTestId("register-submit-btn");
    this.alert = page.getByRole("alert");
  }

  async fillCredentials(email: string, password: string): Promise<void> {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
  }

  async isEmailValid(): Promise<boolean> {
    return this.emailInput.evaluate(
      (element: HTMLInputElement) => element.validity.valid,
    );
  }

  async isPasswordValid(): Promise<boolean> {
    return this.passwordInput.evaluate(
      (element: HTMLInputElement) => element.validity.valid,
    );
  }

  async submit(): Promise<void> {
    await this.submitButton.click();
  }

  async waitForLoginRedirect(): Promise<void> {
    await this.page.waitForURL(/login\.html/);
  }

  async register(email: string, password: string): Promise<void> {
    await this.goto({ waitUntil: "domcontentloaded" });
    await this.fillCredentials(email, password);
    await this.submit();
  }
}
