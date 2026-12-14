import{test, expect} from '@playwright/test';
import {LoginPage} from '../pages/LoginPage';
import { userData } from '../testdata/userdata';
import {HomePage} from '../pages/HomePage';
import {productData} from '../testdata/productdata';
import { ProductPage } from '../pages/ProductPage';
import { CartPage } from '../pages/CartPage';

test('Verify item is added to the cart', async({page}) =>{
    const loginPage= new LoginPage(page);
    const homePage= new HomePage(page);
    const productPage= new ProductPage(page);
    const cartPage= new CartPage(page);
    await page.goto('/');
    await loginPage.login(userData.username,userData.password);
    await homePage.verifyProductVisible(productData.productName);
    await homePage.selectProduct(productData.productName);
    await productPage.verifyProductDetails(productData.productName);
    await productPage.addToCart();
    await productPage.clickAddtoCart();
    await cartPage.clickCartLink();
    await cartPage.verifyProductInCart(productData.productName);

})