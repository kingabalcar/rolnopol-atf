import { type Locator, type Page } from "@playwright/test";
import { BasePage } from "./BasePage";

const DOCS_PAGE_URL = "/docs.html";

export class DocsPage extends BasePage {
  readonly header: Locator;

  constructor(page: Page) {
    super(page, DOCS_PAGE_URL);
    this.header = page.getByTestId("docs-header");
  }
}
