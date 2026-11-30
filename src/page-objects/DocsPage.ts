import { type Locator, type Page } from "@playwright/test";

const DOCS_PAGE_URL = "/docs.html";

export class DocsPage {
  readonly header: Locator;

  constructor(private readonly page: Page) {
    this.header = page.getByTestId("docs-header");
  }

  async goto() {
    return this.page.goto(DOCS_PAGE_URL);
  }
}
