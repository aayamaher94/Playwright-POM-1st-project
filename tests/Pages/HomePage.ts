import { expect, type Locator, type Page } from "@playwright/test";
export class HomePage{
    //========================Locators==================
    readonly page: Page;
    readonly profile_icon: Locator;
    readonly addUserButton: Locator;

    //========================Variables=================

    //========================Constructors==============
    constructor (page: Page){
        this.page = page;
        this.profile_icon = page.getByAltText('profile picture');
        this.addUserButton = page.locator("//button[normalize-space()='Add']");
    }

    //========================Methods===================
    //------------------------Actions-------------------

    //------------------------Assertions----------------
    async assertProfileIcon(){
        await expect(this.profile_icon).toBeVisible();
    }
}