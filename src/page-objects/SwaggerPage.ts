import { type Locator, type Page } from "@playwright/test";

const SWAGGER_PAGE_URL = "/swagger.html";

export class SwaggerPage {
  readonly apiExplorerLink: Locator;

  constructor(private readonly page: Page) {
    this.apiExplorerLink = page.getByTestId("nav-api-explorer");
  }

  async goto() {
    return this.page.goto(SWAGGER_PAGE_URL, {
      waitUntil: "domcontentloaded",
    });
  }
}
