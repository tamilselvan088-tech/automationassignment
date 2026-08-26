import { test, expect } from '@playwright/test';
import { AmazonPage } from '../pages/amazon';
import { config } from '../config/testConfig';
import { amazonTestData } from '../testdata/testData';

test.describe('Amazon Automation', () => {

    test.beforeEach(async ({ page }) => {

        const amazonPage = new AmazonPage(page);

        await page.goto(config.amazonBaseUrl);

        await amazonPage.clickContinueShopping();
    });


    test('01 - Home Page Verification', async ({ page }) => {

        const amazonPage = new AmazonPage(page);

        await expect(page).toHaveTitle(/Amazon/i);

        await expect(
            amazonPage.searchBox
        ).toBeVisible();

        await expect(
            amazonPage.cartLink
        ).toBeVisible();

        await page.screenshot({
            path: 'verification/home-page.png',
            fullPage: true
        });
    });


    test('02 - Category Navigation', async ({ page }) => {

        const amazonPage = new AmazonPage(page);

        await expect(
            amazonPage.hamburgerMenu
        ).toBeVisible();

        await amazonPage.openMenu();

        await expect(
            amazonPage.electronicsLink
        ).toBeVisible();

        await amazonPage.navigateToElectronics();

        await expect(
            page.locator('body')
        ).toContainText(/electronics/i);

        await page.screenshot({
            path: 'verification/02-category-navigation.png',
            fullPage: true
        });
    });


    test('03 - Search Functionality', async ({ page }) => {

        const amazonPage = new AmazonPage(page);

        await amazonPage.searchProduct(
            amazonTestData.searchTerm
        );

        await expect(page).toHaveURL(/\/s\?/i);

        await expect(
            page.locator('body')
        ).toContainText(
            amazonTestData.searchTerm
        );

        await page.screenshot({
            path: 'verification/03-search-functionality.png',
            fullPage: true
        });
    });

});