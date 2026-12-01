import { type Locator, type Page } from "@playwright/test";
import { BasePage } from "./BasePage";
import { PAGE_URLS } from "../constant/pageUrls";

const WELCOME_TO_ROLNOPOL = "Welcome to Rolnopol";

export class HomePage extends BasePage {
  readonly heading: Locator;

  constructor(page: Page) {
    super(page, PAGE_URLS.home);
    this.heading = page.getByRole("heading", {
      name: WELCOME_TO_ROLNOPOL,
    });
  }
}
