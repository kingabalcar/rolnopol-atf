import { type Locator, type Page } from "@playwright/test";
import { BasePage } from "./BasePage";
import { PAGE_URLS } from "../constant/pageUrls";

export class DocsPage extends BasePage {
  readonly header: Locator;

  constructor(page: Page) {
    super(page, PAGE_URLS.docs);
    this.header = page.getByTestId("docs-header");
  }
}
