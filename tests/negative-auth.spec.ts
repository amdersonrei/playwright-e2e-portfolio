import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.describe('UI Negative Authentication Scenarios @negative', () => {
  test('should display error message when logging in with invalid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login('invalid.user@qaportfolio.test', 'WrongPass@999');

    await expect(page.getByText('Your email or password is incorrect!')).toBeVisible();
  });
});
