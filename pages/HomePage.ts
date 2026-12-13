import {Page } from '@playwright/test';
export class HomePage{
    constructor(private page: Page) {}
 async verifyProductVisible(productName: string){
        await this.page.getByRole('link', { name: 'Samsung galaxy s6' });
    }
 async selectProduct(productName: string){
     await this.page.getByRole('link', { name: 'Samsung galaxy s6' }).click();
 }
}