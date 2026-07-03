const { expect } = require('@playwright/test');

class LoginPage{
    constructor(page){
        this.page = page;
        //locators
        this.emailAdressInput = page.locator('form').filter({ hasText: 'Login' }).getByPlaceholder('Email Address')
        this.passwordInput = page.getByPlaceholder('Password');
        this.signInbutton = page.getByRole('button', { name: 'Login' });
    }

    async goTo(baseUrl){
        await this.page.goto(`${baseUrl}/login`)
    }

    async login (email, password){
        await this.emailAdressInput.fill(email);
        await this.passwordInput.fill(password);
        await this.signInbutton.click();
    }

}
module.exports = { LoginPage };