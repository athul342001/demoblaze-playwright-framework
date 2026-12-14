import { test, expect } from '@playwright/test';
import {LoginPage} from '../pages/LoginPage';
import { userData } from '../testdata/userdata';
import {HomePage} from '../pages/HomePage';
import{ProductPage} from '../pages/ProductPage';
import { productData } from '../testdata/productdata';

test('test', async ({ page }) => {
    const homePage= new HomePage(page);
    const productPage= new ProductPage(page);
    const loginPage= new LoginPage(page);
  await page.goto('/');
  await loginPage.login(userData.username, userData.password);
  await loginPage.verifyLoginSuccess(userData.username);
  await homePage.verifyProductVisible(productData.productName);
  await homePage.selectProduct(productData.productName);
});