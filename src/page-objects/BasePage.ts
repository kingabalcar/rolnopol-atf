import { type Page } from "@playwright/test";

type NavigationOptions = Parameters<Page["goto"]>[1];

export abstract class BasePage {
  constructor(
    protected readonly page: Page,
    private readonly url: string,
    private readonly navigationOptions: NavigationOptions = {},
  ) {}

  async goto(options?: NavigationOptions) {
    return this.page.goto(this.url, {
      ...this.navigationOptions,
      ...options,
    });
  }
}
