import { Page, Locator, expect } from '@playwright/test';

export class CheckoutPage {
  readonly page: Page;
  readonly commentTextarea: Locator;
  readonly placeOrderButton: Locator;
  readonly nameOnCardInput: Locator;
  readonly cardNumberInput: Locator;
  readonly cvcInput: Locator;
  readonly expiryMonthInput: Locator;
  readonly expiryYearInput: Locator;
  readonly payButton: Locator;
  readonly orderPlacedHeading: Locator;
  readonly downloadInvoiceButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.commentTextarea = page.locator('textarea[name="message"]');
    this.placeOrderButton = page.getByRole('link', { name: 'Place Order' });
    this.nameOnCardInput = page.locator('[data-qa="name-on-card"]');
    this.cardNumberInput = page.locator('[data-qa="card-number"]');
    this.cvcInput = page.locator('[data-qa="cvc"]');
    this.expiryMonthInput = page.locator('[data-qa="expiry-month"]');
    this.expiryYearInput = page.locator('[data-qa="expiry-year"]');
    this.payButton = page.locator('[data-qa="pay-button"]');
    this.orderPlacedHeading = page.locator('[data-qa="order-placed"]');
    this.downloadInvoiceButton = page.getByRole('link', { name: 'Download Invoice' });
  }

  async placeOrder(comment: string) {
    await this.commentTextarea.fill(comment);
    await this.placeOrderButton.click();
  }

  async fillPaymentAndConfirm(name: string) {
    await this.nameOnCardInput.fill(name);
    await this.cardNumberInput.fill('4111111111111111');
    await this.cvcInput.fill('123');
    await this.expiryMonthInput.fill('12');
    await this.expiryYearInput.fill('2028');
    await this.payButton.click();
  }

  async assertOrderPlacedAndDownloadInvoice() {
    await expect(this.orderPlacedHeading).toBeVisible();
    const downloadPromise = this.page.waitForEvent('download');
    await this.downloadInvoiceButton.click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toContain('invoice');
  }
}
