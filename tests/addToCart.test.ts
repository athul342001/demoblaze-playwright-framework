import {test, expect} from '@playwright/test';
import {LoginPage} from '../pages/LoginPage';
import {userData} from '../testdata/userdata';
import {HomePage} from '../pages/HomePage';
import {productData} from '../testdata/productdata';
import { ProductPage } from '../pages/ProductPage';
test('Add item to the cart', async({page}) =>{
 const loginPage= new LoginPage(page);
 const homePage= new HomePage(page);
 const productPage= new ProductPage(page);
 await page.goto('/');
 await loginPage.login(userData.username,userData.password);
 await loginPage.verifyLoginSuccess(userData.username);
 await homePage.verifyProductVisible(productData.productName);
 await homePage.selectProduct(productData.productName);
 await productPage.addToCart();
 await productPage.clickAddtoCart();
});