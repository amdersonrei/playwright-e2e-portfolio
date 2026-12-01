import { test } from '@playwright/test';
import { generateRandomUser, UserData } from '../utils/userDataGenerator';
import { UserApiHelper } from '../api/UserApiHelper';
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

test.describe('E2E Full Purchase Flow (Hybrid API + UI)', () => {
  let user: UserData;
  let userApi: UserApiHelper;

  test.beforeEach(async ({ request }) => {
    user = generateRandomUser();
    userApi = new UserApiHelper(request);
    await userApi.createUser(user);
  });

  test('should search product, complete checkout and download invoice', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    await loginPage.goto();
    await loginPage.login(user.email, user.password);
    await loginPage.assertUserIsLoggedIn(user.name);

    await productsPage.goto();
    await productsPage.searchAndAddFirstProductToCart('Blue Top');

    await cartPage.proceedToCheckout();
    await checkoutPage.placeOrder('Automated E2E test order via Playwright');
    await checkoutPage.fillPaymentAndConfirm(user.name);
    await checkoutPage.assertOrderPlacedAndDownloadInvoice();
  });

  test.afterEach(async () => {
    await userApi.deleteUser(user.email, user.password);
  });
});
