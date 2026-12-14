import { Page, expect } from '@playwright/test';
export class CartPage{
    constructor(private page: Page) {};
    async clickCartLink(){
        await this.page.getByRole('link', { name: 'Cart', exact: true }).click();
    }
    async verifyProductInCart(productName: string){
        await expect(this.page.locator('#tbodyid')).toContainText(productName);
        await expect(this.page.getByRole('button', { name: 'Place Order' })).toBeVisible();
    }
}