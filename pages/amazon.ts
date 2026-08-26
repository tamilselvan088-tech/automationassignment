import { Page, Locator } from '@playwright/test';

export class AmazonPage {

    readonly page: Page;

    readonly continueShopping: Locator;
    readonly searchBox: Locator;
    readonly cartLink: Locator;
    readonly hamburgerMenu: Locator;
    readonly electronicsLink: Locator;

    constructor(page: Page) {

        this.page = page;

        this.continueShopping = page.getByRole('button', {
            name: /continue shopping/i
        });

        this.searchBox = page.getByRole('searchbox', {
            name: /search/i
        });

       this.cartLink = page.locator('#nav-cart');

        this.hamburgerMenu = page.locator(
            '#nav-hamburger-menu'
        );

        this.electronicsLink = page.locator(
            'a[href*="/electronics/b/"]'
        ).last();
    }

    async clickContinueShopping(): Promise<void> {

        try {

            await this.continueShopping.waitFor({
                state: 'visible',
                timeout: 5000
            });

            await this.continueShopping.click();

            await this.page.waitForLoadState(
                'domcontentloaded'
            );

        } catch {

            // Continue shopping prompt is not present
        }
    }

    async searchProduct(searchTerm: string): Promise<void> {

        await this.searchBox.fill(searchTerm);

        await this.searchBox.press('Enter');

        await this.page.waitForLoadState(
            'domcontentloaded'
        );
    }

    async openMenu(): Promise<void> {

        await this.hamburgerMenu.click();
    }

    async navigateToElectronics(): Promise<void> {

        await this.electronicsLink.click({
            force: true
        });

        await this.page.waitForLoadState(
            'domcontentloaded'
        );
    }
}