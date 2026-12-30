
import {  test, expect } from '../fixtures/pageFixtures';

import {login} from '../pages/utils/testData'
//npx playwright test --ui

test.describe("Login Page", () => {
   
    test.beforeEach(async ({ homePage }) => {
       
        await homePage.goto();
    })

    test('PageTitleVisible', async ({ homePage }) => {

        await expect(homePage.logo).toBeVisible();
    });
    //npx playwright test --ui

   
    test('login', async ({ loginPage ,page}) => {
        
        // await loginPage.login(login.email, login.password);
        await expect(page).toHaveTitle("Practice Software Testing - Toolshop - v5.0")
      });
    
})