import { type Locator, type Page } from "@playwright/test";
import { BasePage } from "./BasePage";
import { PAGE_URLS } from "../constant/pageUrls";

export class SwaggerPage extends BasePage {
  readonly apiExplorerLink: Locator;

  constructor(page: Page) {
    super(page, PAGE_URLS.swagger, {
      waitUntil: "domcontentloaded",
    });
    this.apiExplorerLink = page.getByTestId("nav-api-explorer");
  }
}
