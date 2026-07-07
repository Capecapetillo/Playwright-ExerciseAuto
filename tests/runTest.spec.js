const { test, expect } = require('@playwright/test');
const { POMManager } = require('../pages/POMManager');


const EMAIL = process.env.TEST_EMAIL || 'Onetest@test12.com';
const PASSWORD = process.env.TEST_PASSWORD || 'Onetes12test';

// Reusable login helper function
async function login(page){
    const pm = new POMManager(page);
    const loginpage = pm.getLoginPage();

    //navigate and log in
    await loginpage.goTo();
    await loginpage.login(EMAIL, PASSWORD);
}

//Test scenario
test('Navigate to Man Tshirts category via the sidebar accordion', async ({page}) =>
{      
     // 1. Log in using your helper function
        await login(page);
    // 2. Instantiate POMManager inside the test to get the HomePage instance
        const pm = new POMManager(page);
        const homePage = pm.getHomePage();
        const productsPage = pm.getProductsPage();
        // 3. Click 'Men' to expand the accordion category
        await homePage.clickOnmanLink();
        
    // (Exposing these locators through properties or getters on homePage)
    await expect(homePage.tshirtsSubCategory).toBeVisible();
    await expect(homePage.jeansSubCategory).toBeVisible();
        // 4. Click 'Tshirts' sub-category once it becomes visible
        await homePage.clickShirtsLink();
        //Wait for the product list grid container to load
        await productsPage.waitForProductsToLoad();
        await productsPage.clickViewProductFor('Pure Cotton V-Neck T-Shirt');
        //Assert that you arrived safely at the product details view
        await expect(page).toHaveURL(/.*product_details\/28/);
});

test('Add "Stylish Dress" to cart directly from Home Page and verify', async ({page}) =>{
    // 1. Log in using your helper function
        await login(page);
    // 2. Grab the Page Object instances from the POMManager
    const pm = new POMManager(page);
    const homePage = pm.getHomePage();
    // 3. Add "Stylish Dress" to the cart directly from the Home page feed
    // (This triggers the hover action and clicks the correct overlay button)
    await homePage.addProductToCart('Stylish Dress');
    // 4. Click the 'View Cart' button on the scoped confirmation modal popup
    await homePage.clickToViewCart();
});

test('Search for a product on the products page and verify the results', async ({page}) =>{
    // 1. Log in using your helper function
        await login(page);
        // 2. Grab the Page Object instances from the POMManager
    const pm = new POMManager(page);
    const homePage = pm.getHomePage();
    const productsPage = pm.getProductsPage();
    // 3. Click the 'Products' navigation link using your exact POM method
    await homePage.clickProductsLink();
    await expect(page).toHaveURL(/.*products/);
    //4. Use your clean ProductsPage POM methods to search for a product
    await productsPage.searchForProduct('Jeans');
    // 5. Assertions using your existing and new POM locators
    await expect(productsPage.searchedTitle).toBeVisible();
    await productsPage.waitForProductsToLoad(); // Reusing your existing method
    await expect(productsPage.productContainer.filter({ hasText: 'Jeans' }).first()).toBeVisible();

    });