
import {  test, expect } from '../fixtures/pageFixtures';

import {urls} from '../pages/utils/testData'
//npx playwright test --ui

test.describe("Account Page", () => {
   
   
      test('AccountPage' , async ({loginPage, page}) =>{
        // await loginPage.login(login.email, login.password);
        await page.goto(urls.account);
        await expect(page).toHaveURL(urls.account);
          await expect(page.locator('[data-test="nav-menu"]')).toContainText('Jack Howe');
        await expect(page.locator('[data-test="nav-invoices"]')).toContainText('Invoices');
        await expect(page.locator('[data-test="nav-messages"]')).toContainText('Messages');
        await expect(page.locator('[data-test="page-title"]')).toContainText('My account');
      
      });
    
})






