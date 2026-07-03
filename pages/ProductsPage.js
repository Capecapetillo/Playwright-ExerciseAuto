const { expect } = require('@playwright/test');

class ProductsPage {
    constructor(page){
         this.page = page;
         //locators // Target the individual product block containers
         this.productContainer = page.locator('.col-sm-4');//css selector
       
    }

    async waitForProductsToLoad() {
        await expect(this.productContainer.first()).toBeVisible();
    }

    async clickViewProductFor(productName){
       const targetProductCard = this.productContainer.filter({ hasText: productName });
        await targetProductCard.getByRole('link', { name: 'View Product' }).click();
    }

}
module.exports = { ProductsPage };