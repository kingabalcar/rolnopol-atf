import { type Locator, type Page } from "@playwright/test";
import { BasePage } from "./BasePage";

const SWAGGER_PAGE_URL = "/swagger.html";

export class SwaggerPage extends BasePage {
  readonly apiExplorerLink: Locator;

  constructor(page: Page) {
    super(page, SWAGGER_PAGE_URL, {
      waitUntil: "domcontentloaded",
    });
    this.apiExplorerLink = page.getByTestId("nav-api-explorer");
  }
}
