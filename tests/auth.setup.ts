import { test as setup, expect } from '@playwright/test';
import { login } from '../pages/utils/testData';

const authFile = 'playwright/.auth/user.json';

setup('authenticate', async ({ page }) => {
  await page.goto('https://practicesoftwaretesting.com/auth/login');
  await page.locator('[data-test="email"]').fill(login.email);
  await page.locator('[data-test="password"]').fill(login.password);
  await page.locator('[data-test="login-submit"]').click();

  // Confirm login finished before saving the session
  await expect(page.locator('[data-test="page-title"]')).toHaveText('My account');
  await page.context().storageState({ path: authFile });
});