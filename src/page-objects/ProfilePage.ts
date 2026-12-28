import { type Locator, type Page } from "@playwright/test";
import { PAGE_URLS } from "../constant/pageUrls";
import { BasePage } from "./BasePage";

export class ProfilePage extends BasePage {
  readonly profileInformationHeading: Locator;
  readonly updateProfileHeading: Locator;
  readonly dangerZoneHeading: Locator;
  readonly profileName: Locator;

  constructor(page: Page, profileName: string) {
    super(page, PAGE_URLS.profile);
    this.profileName = page.getByRole("heading", { name: profileName });
    this.profileInformationHeading = page.getByRole("heading", {
      name: "Profile Information",
    });
    this.updateProfileHeading = page.getByRole("heading", {
      name: "Update Profile",
    });
    this.dangerZoneHeading = page.getByRole("heading", {
      name: "Danger Zone",
    });
  }
}
