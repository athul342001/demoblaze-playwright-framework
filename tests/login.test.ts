import { test, expect } from '@playwright/test';
import {LoginPage} from '../pages/LoginPage';
import { userData } from '../testdata/userdata';
test('Verify user can login successfully', async ({ page }) => {
  await page.goto('/');
  const loginPage= new LoginPage(page); 
  await loginPage.login(userData.username, userData.password);
  await page.waitForSelector(`text=Welcome ${userData.username}`, { state: 'visible' });
  await loginPage.verifyLoginSuccess(userData.username);
});