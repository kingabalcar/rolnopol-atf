import { type Locator, type Page } from "@playwright/test";
import { PAGE_URLS } from "../constant/pageUrls";
import { BasePage } from "./BasePage";

export class ProfilePage extends BasePage {
  readonly profileInformationHeading: Locator;
  readonly updateProfileHeading: Locator;
  readonly dangerZoneHeading: Locator;

  constructor(page: Page) {
    super(page, PAGE_URLS.profile);
    this.profileInformationHeading = page.getByRole("heading", {
      name: /profile information/i,
    });
    this.updateProfileHeading = page.getByRole("heading", {
      name: /update profile/i,
    });
    this.dangerZoneHeading = page.getByRole("heading", {
      name: /danger zone/i,
    });
  }
}
