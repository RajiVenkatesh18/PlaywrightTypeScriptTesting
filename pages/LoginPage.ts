

import {  Page,  Locator } from '@playwright/test';


export class LoginPage {

readonly page: Page;
readonly emailTextBox: Locator;
readonly passwordTextBox: Locator;
readonly submitButton:Locator;
readonly signInLink: Locator;

constructor(page: Page) {

    this.page = page;
    this.emailTextBox = page.locator('[data-test="email"]');
    this.passwordTextBox = page.locator('[data-test="password"]');
    this.submitButton = page.locator('[data-test="login-submit"]');
    this.signInLink = page.locator('[data-test="nav-sign-in"]'); 

}

async login(email: string, password: string) {
    await this.signInLink.click();
    await this.emailTextBox.fill(email);
    await this.passwordTextBox.fill(password);
    await this.submitButton.click();
  }
}