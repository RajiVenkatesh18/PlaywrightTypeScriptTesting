import { test, expect } from '../fixtures/pageFixtures';

import { HomePage } from '../pages/HomePage'


test.describe("Home Page", () => {
    // let homePage: HomePage;  //declare

    test.beforeEach(async ({ homePage }) => {
        // homePage = new HomePage(page);
        await homePage.goto();
    })

    test('PageTitleVisible', async ({ homePage }) => {

        await expect(homePage.logo).toBeVisible();
    });
})
