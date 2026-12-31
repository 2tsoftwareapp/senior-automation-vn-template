import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { UserApi } from '../api/UserApi';
// import { SqlHelper } from '../utils/SqlHelper'; // uncomment when ready

test('Login with API-created user', async ({ page, request }) => {
  const userApi = new UserApi(request);

  // 1. Create data via API
  const user = await userApi.createUser({
    email: `test_${Date.now()}@example.com`,
    password: 'Pass123!',
  });

  // 2. (Optional) Verify in DB
  // const sql = new SqlHelper();
  // await sql.connect();
  // const rows = await sql.query('SELECT * FROM users WHERE email = $1', [user.email]);
  // expect(rows.length).toBe(1);

  // 3. UI test with POM
  const loginPage = new LoginPage(page);
  await page.goto('/login');
  await loginPage.login(user.email, 'Pass123!');

  await expect(page).toHaveURL(/dashboard/);

  // 4. Cleanup
  await userApi.deleteUser(user.id);
});
