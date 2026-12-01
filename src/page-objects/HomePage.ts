import { type Locator, type Page } from "@playwright/test";
import { BasePage } from "./BasePage";

const HOME_PAGE_URL = "/";
const WELCOME_TO_ROLNOPOL = "Welcome to Rolnopol";

export class HomePage extends BasePage {
  readonly heading: Locator;

  constructor(page: Page) {
    super(page, HOME_PAGE_URL);
    this.heading = page.getByRole("heading", {
      name: WELCOME_TO_ROLNOPOL,
    });
  }
}
