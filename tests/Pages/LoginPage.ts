import { expect, type Locator, type Page } from "@playwright/test";
export class LoginPage{
    //========================Locators==================
    readonly page: Page;
    readonly UserName_tb: Locator;
    readonly password_tb: Locator;
    readonly login_btn: Locator;
    readonly invalidLoginMessage: Locator;

    //========================Variables=================

    readonly URL: string = "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login";
    readonly invalidLoginMessageText: string = "Invalid credentials";

    //========================Constructors==============
    constructor (page: Page){
        this.page = page;
        this.UserName_tb = page.getByPlaceholder('Username');
        this.password_tb = page.getByPlaceholder('Password');
        this.login_btn = page.getByRole('button');
        this.invalidLoginMessage = page.locator('//p[@class="oxd-text oxd-text--p oxd-alert-content-text"]');

    }

    //========================Methods===================
    //------------------------Actions-------------------

    async goto(){
        await this.page.goto(this.URL);   //open URL
    }
    async login(Username: string, Password: string){
        await this.UserName_tb.fill(Username);
        await this.password_tb.fill(Password);
        await this.login_btn.click();

    }

    //------------------------Assertions----------------
    async assertInvalidMessage(){
        await expect(this.invalidLoginMessage).toHaveText(this.invalidLoginMessageText);
    }
}