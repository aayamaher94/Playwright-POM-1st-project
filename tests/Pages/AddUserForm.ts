import { expect, type Locator, type Page } from "@playwright/test";

export class AddUserForm{
    //========================Locators==================
    readonly page: Page;
    readonly userRoleDropdown: Locator;
    readonly employeeNameInput: Locator;
    readonly usernameInput: Locator;
    readonly statusDropdown: Locator;
    readonly passwordInput: Locator;
    readonly confirmPasswordInput: Locator;
    readonly saveButton: Locator; 
    readonly cancelButton: Locator;

    //========================Variables=================

    //========================Constructors==============
    constructor (page: Page){
        this.page = page;
        this.userRoleDropdown = page.locator('(//div[@class="oxd-select-wrapper"])[1]');
        this.employeeNameInput = page.getByPlaceholder('Type for hints...');
        this.usernameInput = page.locator('(//input[contains(@class , "oxd-input")])[2]');
        this.statusDropdown = page.locator('(//div[@class="oxd-select-wrapper"])[2]');
        this.passwordInput = page.locator('(//input[@type="password"])[1]');
        this.confirmPasswordInput = page.locator('(//input[@type="password"])[2]');
        this.saveButton = page.locator('//button[@type="submit"]');
        this.cancelButton = page.locator('//button[@type="button"]');
    }

    //========================Methods===================
    //------------------------Actions-------------------
        async selectUserRole(role: string){ 
            await this.userRoleDropdown.click();
            const option = this.page.locator(`//div[@role="listbox"]//span[text()="${role}"]`);
            await option.click();
        }
        async enterEmployeeName(employeeName: string){
            await this.employeeNameInput.fill(employeeName);
        }   
        async enterUsername(username: string){
            await this.usernameInput.fill(username);
        }   
        async selectStatus(status: string){
            await this.statusDropdown.click();
            const option = this.page.locator(`//div[@role="listbox"]//span[text()="${status}"]`);
            await option.click();
        }
        async enterPassword(password: string){
            await this.passwordInput.fill(password);
        }   
        async enterConfirmPassword(confirmPassword: string){
            await this.confirmPasswordInput.fill(confirmPassword);
        }   
        async clickSave(){
            await this.saveButton.click();
        }
        async clickCancel(){
            await this.cancelButton.click();
        }


    //------------------------Assertions----------------
    
    
}