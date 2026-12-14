import { Page } from '@playwright/test';
export class HomePage {
    constructor(private page: Page) { }
    async verifyProductVisible(productName: string) {
        await this.page.getByRole('link', { name: productName });
    }
    async selectProduct(productName: string) {
        await this.page.getByRole('link', { name: productName }).click();
    }
    async verifyLogoutSuccess() {
        await this.page.getByRole('link', { name: 'Log out' }).isVisible();
        await this.page.getByRole('link', { name: 'Log out' }).click();
    }
}