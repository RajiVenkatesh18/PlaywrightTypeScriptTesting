import {  Page,  Locator } from '@playwright/test';
import { title } from './utils/testData'

export class HomePage{

    readonly page:Page;
   
    readonly logo:Locator;
    readonly homelink:Locator;

    constructor(page: Page){
        this.page = page;
        this.homelink = page.locator('[data-test="nav-home"]');
        // this.signInLink = page.locator('[data-test="nav-sign-in"]')
        // LoginPage.ts constructor
this.logo = page.getByTitle(title.logo);
    }

    async goto() {
        await this.page.goto(process.env.URL);
    }

   async clickHomePageAfterLogin() {
    await this.homelink.click();
   }

   
}