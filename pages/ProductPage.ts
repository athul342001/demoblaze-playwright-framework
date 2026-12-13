import {Page, expect} from '@playwright/test';
export class ProductPage{
    constructor(private page: Page) {};
    async verifyProductDetails(productName: string){
        await expect(this.page.locator('h2')).toContainText('Samsung galaxy s6');
        await expect(this.page.locator('#more-information')).toContainText('The Samsung Galaxy S6 is powered by 1.5GHz octa-core Samsung Exynos 7420 processor and it comes with 3GB of RAM. The phone packs 32GB of internal storage cannot be expanded.');
}
}
