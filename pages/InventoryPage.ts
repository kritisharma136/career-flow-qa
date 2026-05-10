import { Page, Locator, expect } from '@playwright/test';

export class InventoryPage {
  readonly page: Page;
  readonly inventoryList: Locator;
  readonly addToCartBtn: Locator;
  readonly cartBadge: Locator;
  readonly menuBtn: Locator;
  readonly logoutLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.inventoryList = page.locator('.inventory_list');
    this.addToCartBtn = page.locator('#add-to-cart-sauce-labs-backpack');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.menuBtn = page.locator('#react-burger-menu-btn');
    this.logoutLink = page.locator('#logout_sidebar_link');
  }

  async verifyInventoryLoaded() {
  await expect(this.inventoryList).toBeVisible({ timeout: 5000 });
}
  async addProductToCart() {
    await this.addToCartBtn.click();
  }

  async verifyProductAdded() {
    await expect(this.cartBadge).toHaveText('1');
  }

  async goToCart() {
    await this.page.click('.shopping_cart_link');
  }

  async logout() {
  await this.menuBtn.click();

  await this.logoutLink.waitFor({ state: 'visible' }); // smart wait
  await this.logoutLink.click();
}
}