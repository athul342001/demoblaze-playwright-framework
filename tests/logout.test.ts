import {test} from '@playwright/test';
import{ HomePage} from '../pages/HomePage';
import {LoginPage} from '../pages/LoginPage';
import { userData } from '../testdata/userdata';

test('Verify user can logout successfully', async ({page}) =>{
        await page.goto('/');
        const loginPage= new LoginPage(page);
        const homePage= new HomePage(page);
        await loginPage.login(userData.username, userData.password);
        await homePage.verifyLogoutSuccess();
})