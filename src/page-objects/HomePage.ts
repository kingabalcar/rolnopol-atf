import { type Locator, type Page } from "@playwright/test";

const HOME_PAGE_URL = "/";
const WELCOME_TO_ROLNOPOL = "Welcome to Rolnopol";

export class HomePage {
  readonly heading: Locator;

  constructor(private readonly page: Page) {
    this.heading = page.getByRole("heading", {
      name: WELCOME_TO_ROLNOPOL,
    });
  }

  async goto() {
    return this.page.goto(HOME_PAGE_URL);
  }
}
