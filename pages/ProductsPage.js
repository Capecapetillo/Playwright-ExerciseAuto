const { expect } = require('@playwright/test');

class ProductsPage {
    constructor(page){
         this.page = page;
         //locators // Target the individual product block containers
         this.productContainer = page.locator('.features_items .col-sm-4');//css selector
       // New locators for the search functionality
         this.searchBar = page.getByPlaceholder('Search Product');
         this.searchButton = page.locator('#submit_search');// Kept ID since the button uses a font-icon rather than text
         this.searchedTitle = page.getByRole('heading', { name: 'Searched Products', exact: true });

    }

    async waitForProductsToLoad() {
        await expect(this.productContainer.first()).toBeVisible();
    }

    async clickViewProductFor(productName){
       const targetProductCard = this.productContainer.filter({ hasText: productName });
        await targetProductCard.getByRole('link', { name: 'View Product' }).click();
    }

   // New action method to interact with the search bar
    async searchForProduct(productName) {
        await this.searchBar.fill(productName);
        await this.searchButton.click();
    }

}
module.exports = { ProductsPage };