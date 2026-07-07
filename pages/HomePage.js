const { expect } = require('@playwright/test');

class HomePage {
    constructor(page){
        this.page = page;
        //locators
        //Define the product card container locator
        this.productContainer = page.locator('.features_items .col-sm-4');
        // Locate the 'Men' link specifically inside the Category sidebar section
        this.menCategoryAccordion = page.getByRole('link', { name: /Men/});
        this.shirtsLink = page.locator('#accordian').getByRole('link', { name: 'Tshirts' });
        // Locators targeting the expanded sub-categories
        this.tshirtsSubCategory = page.getByRole('link', { name: 'Tshirts', exact: true });
        this.jeansSubCategory = page.getByRole('link', { name: 'Jeans', exact: true });
        //Locate the outer modal box first using its unique class
        this.cartModal = page.locator('.modal-content');
        //Chain it! Look for the "View Cart" link ONLY inside that modal container
        this.viewCartModalLink = this.cartModal.getByRole('link', { name: 'View Cart' });
        //selecting products link on home page
        this.productsLinkonHome = page.getByRole('link', { name: 'Products' });

    }   

    async clickOnmanLink(){
        await this.menCategoryAccordion.click();
    }

    async clickShirtsLink(){
        await this.shirtsLink.click();
    }

    async addProductToCart(productName){
        // Step 1: Playwright finds the outer <div class="col-sm-4"> that contains "Stylish Dress"
        const targetProductCard = this.productContainer.filter({ hasText: productName });
        // Step 2: It hovers over that exact box, causing the website to show the overlay
        await targetProductCard.hover();
        // FIX: Use getByText instead of getByRole since the element is a generic element, not an <a> link
        // Using .last() safely targets the active overlay instance
        await targetProductCard.getByText('Add to cart').last().click();
    }

    //Handle the modal popup display and click transition, Playwright will wait for the modal to appear, 
    // then click the link inside it
    async clickToViewCart() { 
        await expect(this.viewCartModalLink).toBeVisible();
        await this.viewCartModalLink.click();
    }
   
    async clickProductsLink(){
        await this.productsLinkonHome.click();
    }
}
module.exports = { HomePage };