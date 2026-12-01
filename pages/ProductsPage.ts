import { Page, Locator } from '@playwright/test';

export class ProductsPage {
  readonly page: Page;
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly firstAddToCartButton: Locator;
  readonly viewCartLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchInput = page.locator('#search_product');
    this.searchButton = page.locator('#submit_search');
    this.firstAddToCartButton = page.locator('.productinfo a.add-to-cart').first();
    this.viewCartLink = page.getByRole('link', { name: 'View Cart' });
  }

  async goto() {
    await this.page.goto('https://automationexercise.com/products');
  }

  async searchAndAddFirstProductToCart(productName: string) {
    await this.searchInput.fill(productName);
    await this.searchButton.click();
    await this.firstAddToCartButton.click();
    await this.viewCartLink.click();
  }
}
