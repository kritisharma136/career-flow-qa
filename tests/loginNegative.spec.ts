import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { users } from '../utils/testData';

test('Invalid login should show error message', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login(users.invalidUser.username, users.invalidUser.password);

  await loginPage.verifyErrorMessage();
});