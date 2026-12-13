import {Page} from '@playwright/test';
import { userData } from '../testdata/userdata';
export class LoginPage{
    constructor(private page: Page) {}

    async clickLoginlink(){
          await this.page.getByRole('link', { name: 'Log in' }).click();
    }
    async enterUsername(username: string){
        await this.page.locator('#loginusername').fill(username);
    }
    async enterPassword(password: string){
        await this.page.locator('#loginpassword').fill(password);
}
    async clickLoginButton(){
        await this.page.getByRole('button', { name: 'Log in' }).dblclick();
    }
    async login(username: string, password: string){
        await this.clickLoginlink();
        await this.enterUsername(username);
        await this.enterPassword(password);
        await this.clickLoginButton();
    }
    async verifyLoginSuccess(username:string){
        await this.page.getByRole('link', { name: `Welcome ${userData.username}` });
    }
    
}
