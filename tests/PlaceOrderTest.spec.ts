import {  test, expect } from '../fixtures/pageFixtures';
import { HomePage } from '../pages/HomePage';

import {login} from '../pages/utils/testData'
//npx playwright test --ui

test.describe("PlaceOrderForProduct", () => {
   
    test.beforeEach(async ({ homePage }) => {
       
        await homePage.goto();
    })

    test('PageTitleVisible', async ({ homePage }) => {

        await expect(homePage.logo).toBeVisible();
    });
    //npx playwright test --ui

   
   
      test('VerifyPlaceItemOrder' , async ({loginPage,homePage,placeOrderPage}) =>{
        // await loginPage.login(login.email, login.password);
        await homePage.clickHomePageAfterLogin();
        await expect(placeOrderPage.productPliers).toBeVisible();
        await placeOrderPage.clickProductPliersOnHomePage();
        await expect(placeOrderPage.ProductName).toBeVisible();
        await expect(placeOrderPage.addToCart).toContainText('Add to cart');
        await expect(placeOrderPage.addToFavorites).toContainText('Add to favourites');
        //await expect(page.locator('[data-test="add-to-compare"]')).toContainText('Compare');
      //  await expect(page.locator('[data-test="quantity"]')).toHaveValue('1');
        await placeOrderPage.clickAddToCart();
       await expect(placeOrderPage.alert).toContainText('Product added to shopping cart.');
       await expect(placeOrderPage.cartIcon).toBeVisible();
       await placeOrderPage.clickCartIcon();
       await expect(placeOrderPage.proceedToCheckout).toBeVisible();
       await placeOrderPage.clickProceedToCheckOut();
       await expect(placeOrderPage.proceedToCheckOut2).toBeVisible();
       await placeOrderPage.clickProceedToCheckOut2();
       await placeOrderPage.fillInPostalCode();
       await placeOrderPage.fillInHouseNumber();
       await placeOrderPage.clickProceedToCheckOut3();
       await placeOrderPage.selectPaymentMethod();
       await expect(placeOrderPage.paymentMethod).toContainText('Cash on Delivery');
       await placeOrderPage.clickCheckPaymentButton();
       await placeOrderPage.verifyPaymentSuccessMessage();
       await expect(placeOrderPage.confirmButton).toContainText('Confirm');
       await placeOrderPage.clickConfirmButton();
       await placeOrderPage.verifyPlaceOrderConfirmation();


      });

    })