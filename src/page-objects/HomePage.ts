import { type Locator, type Page } from "@playwright/test";
import { BasePage } from "./BasePage";
import { PAGE_URLS } from "../constant/pageUrls";

const WELCOME_TO_ROLNOPOL = "Welcome to Rolnopol";

export class HomePage extends BasePage {
  readonly heading: Locator;
  readonly logoutButton: Locator;
  readonly loginLink: Locator;

  constructor(page: Page) {
    super(page, PAGE_URLS.home);
    this.heading = page.getByRole("heading", {
      name: WELCOME_TO_ROLNOPOL,
    });
    this.logoutButton = page.getByTestId("logout-btn");
    this.loginLink = page.getByRole("link", { name: "Login", exact: true });
  }

  async logout(): Promise<void> {
    await this.logoutButton.click();
  }
}
