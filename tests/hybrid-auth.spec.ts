import { test } from '@playwright/test';
import { generateRandomUser, UserData } from '../utils/userDataGenerator';
import { UserApiHelper } from '../api/UserApiHelper';
import { LoginPage } from '../pages/LoginPage';

test.describe('Hybrid API + UI Authentication Flow', () => {
  let user: UserData;
  let userApi: UserApiHelper;

  test.beforeEach(async ({ request }) => {
    user = generateRandomUser();
    userApi = new UserApiHelper(request);
    await userApi.createUser(user);
  });

  test('should login successfully using an API-created user', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login(user.email, user.password);
    await loginPage.assertUserIsLoggedIn(user.name);
  });

  test.afterEach(async () => {
    await userApi.deleteUser(user.email, user.password);
  });
});
