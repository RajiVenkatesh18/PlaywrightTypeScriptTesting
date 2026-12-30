import {  Page,  Locator , expect} from '@playwright/test';

export class PlaceOrderPage {

    readonly page: Page;
    readonly productPliers : Locator;
    readonly ProductName: Locator;
    readonly addToCart: Locator;
    readonly addToFavorites:Locator;
    readonly alert:Locator;
    readonly cartIcon:Locator;
    readonly productQuantity:Locator;
    readonly productTitle:Locator;
    readonly proceedToCheckout:Locator;
    readonly proceedToCheckOut2:Locator;
    readonly proceedToCheckOut3:Locator;
    readonly country:Locator;
    readonly postalCode:Locator;
    readonly houseNumber:Locator;
    readonly paymentMethod:Locator;
    readonly checkPaymentButton:Locator;
    readonly paymentSuccessMessage:Locator;
    readonly confirmButton:Locator;
    readonly orderConfirmation:Locator;

    constructor(page: Page){
        this.page =page;
        this.productPliers = page.locator('[data-test="product-name"]').getByText('Pliers', { exact: true });
        this.ProductName = page.locator('[data-test="product-name"]');
        this.addToCart = page.locator('[data-test="add-to-cart"]');
        this.addToFavorites = page.locator('[data-test="add-to-favorites"]');
        this.alert = page.getByRole('alert', { name: 'Product added to shopping' });
        this.cartIcon = page.locator('[data-test="nav-cart"]');
        this.productQuantity = page.locator('[data-test="product-quantity"]');
        this.productTitle = page.locator('[data-test="product-title"]');
        this.proceedToCheckout = page.locator('[data-test="proceed-1"]');
        this.proceedToCheckOut2 = page.locator('[data-test="proceed-2"]');
        this.proceedToCheckOut3 = page.locator('[data-test="proceed-3"]');
        this.country = page.locator('select#country');
        this.postalCode = page.locator('[data-test="postal_code"]');
        this.houseNumber = page.locator('[data-test="house_number"]');
        this.paymentMethod = page.locator('[data-test="payment-method"]');
        this.checkPaymentButton = page.locator('[data-test="finish"]');
        this.paymentSuccessMessage = page.locator('[data-test="payment-success-message"]');
        this.confirmButton = page.locator('[data-test="finish"]');
        this.orderConfirmation = page.getByText('Thanks for your order! Your');

    }
   
    async clickProductPliersOnHomePage() {

      
     await this.productPliers.click();
    }

    async clickAddToCart() {
        
    await this.addToCart.click();
    }

    
    async clickCartIcon() {
        
        await this.cartIcon.click();
        }
    
    async clickProceedToCheckOut() {
        
            await this.proceedToCheckout.click();
        }

    async clickProceedToCheckOut2() {
        
            await this.proceedToCheckOut2.click();
        }
    async selectCountry(){

        const page = this.country.page();

        // Wait until the saved address has loaded
        await this.country.page().waitForLoadState('networkidle'); // saved address loads
        await this.country.click();
        await this.country.selectOption({ value: 'US' });
        await expect(this.country).toHaveValue('US');

    }
 async fillInPostalCode(){
     await this.postalCode.fill('12345');
 }

 async fillInHouseNumber() {
     await this.houseNumber.fill('42');
 }


 async clickProceedToCheckOut3() {
        
    await this.proceedToCheckOut3.click();
}

async selectPaymentMethod() {
    await this.paymentMethod.click();
    await this.paymentMethod.selectOption({ value: 'cash-on-delivery'});
    

}

async clickCheckPaymentButton() {
    await expect(this.checkPaymentButton).toContainText('Check payment');
    await this.checkPaymentButton.click();
}

async verifyPaymentSuccessMessage() {
    await expect(this.paymentSuccessMessage).toContainText('Payment was successful');
    await expect(this.paymentSuccessMessage).toBeVisible();
}
async clickConfirmButton(){
    await this.confirmButton.click();
}
async verifyPlaceOrderConfirmation(){
 await expect(this.orderConfirmation).toContainText('Thanks for your order! Your invoice number is INV-')
}

}