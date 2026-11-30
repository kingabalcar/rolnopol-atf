import { type Locator, type Page } from "@playwright/test";

const REGISTRATION_PAGE_URL = "/register.html";

export class RegistrationPage {
  readonly subtitle: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly submitButton: Locator;
  readonly alert: Locator;

  constructor(private readonly page: Page) {
    this.subtitle = page.getByTestId("register-subtitle");
    this.emailInput = page.getByTestId("email-input");
    this.passwordInput = page.getByTestId("password-input");
    this.submitButton = page.getByTestId("register-submit-btn");
    this.alert = page.getByRole("alert");
  }

  async goto(
    options?: {
      waitUntil?: "load" | "domcontentloaded" | "networkidle" | "commit";
    },
  ) {
    return this.page.goto(REGISTRATION_PAGE_URL, options);
  }

  async fillCredentials(email: string, password: string): Promise<void> {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
  }

  async submit(): Promise<void> {
    await this.submitButton.click();
  }

  async register(email: string, password: string): Promise<void> {
    await this.goto({ waitUntil: "domcontentloaded" });
    await this.fillCredentials(email, password);
    await this.submit();
  }
}
