const { LoginPage } = require('./LoginPage');
const { HomePage } = require('./HomePage');
const { ProductsPage } = require('./ProductsPage');


class POMManager {
    constructor(page) {
        this.page = page;
        this.loginPage =  new LoginPage(this.page);
        this.homePage = new HomePage(this.page);
        this.productsPage = new ProductsPage(this.page);

    }

    getLoginPage(){
        return this.loginPage;
    }

    getHomePage(){
        return this.homePage;
    }

    getProductsPage(){
        return this.productsPage;
    }


}
module.exports = { POMManager };