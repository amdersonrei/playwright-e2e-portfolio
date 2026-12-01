import { Page, Locator } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly proceedToCheckoutButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.proceedToCheckoutButton = page.locator('.check_out');
  }

  async proceedToCheckout() {
    await this.proceedToCheckoutButton.click();
  }
}
