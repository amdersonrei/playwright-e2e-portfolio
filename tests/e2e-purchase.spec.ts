import { test } from '../fixtures/baseTest';
import { generateRandomUser, UserData } from '../utils/userDataGenerator';

test.describe('E2E Full Purchase Flow (Hybrid API + UI) @e2e', () => {
  let user: UserData;

  test.beforeEach(async ({ userApi }) => {
    user = generateRandomUser();
    await userApi.createUser(user);
  });

  test('should search product, complete checkout and download invoice', async ({
    loginPage,
    productsPage,
    cartPage,
    checkoutPage,
  }) => {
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

  test.afterEach(async ({ userApi }) => {
    await userApi.deleteUser(user.email, user.password);
  });
});
