import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { users } from '../utils/testData';

test('E2E: Login → Add to cart → Validate → Logout', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const inventory = new InventoryPage(page);
  const cart = new CartPage(page);

  await loginPage.goto();
  await loginPage.verifyLoginPageLoaded();

  await loginPage.login(users.validUser.username, users.validUser.password);

  await inventory.verifyInventoryLoaded();

  await inventory.addProductToCart();
  await inventory.verifyProductAdded();

  await inventory.goToCart();

  await cart.verifyItemInCart();

  await inventory.logout();

  await expect(page).toHaveURL(/saucedemo/);
});