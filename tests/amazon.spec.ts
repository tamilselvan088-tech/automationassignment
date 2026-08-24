import { test, expect, Page } from '@playwright/test';

async function clickContinueShopping(page: Page) {
  const continueShopping = page.getByRole('button', {
    name: /continue shopping/i
  });

  try {
    await continueShopping.waitFor({ state: 'visible', timeout: 5000 });
    await continueShopping.click();
    await page.waitForLoadState('domcontentloaded');
    return;
  } catch {
    // Continue shopping prompt is not present.
  }
}

test.describe('Amazon Automation', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.amazon.in/');
    await clickContinueShopping(page);
  });

  test('01 - Home Page Verification', async ({ page }) => {
    await expect(page).toHaveTitle(/Amazon/i);

    await expect(
      page.getByRole('searchbox', { name: /search/i })
    ).toBeVisible();

    await expect(
      page.getByRole('link', { name: /cart/i })
    ).toBeVisible();

    await page.screenshot({
      path: 'verification/home-page.png',
      fullPage: true
    });
  });

  test('02 - Category Navigation', async ({ page }) => {
    const allMenu = page.locator('#nav-hamburger-menu');

    await expect(allMenu).toBeVisible();
    await allMenu.click();

    const electronics = page.locator('a[href*="/electronics/b/"]').last();

    await expect(electronics).toBeVisible();
    await electronics.click({ force: true });

    await page.waitForLoadState('domcontentloaded');

    await expect(page.locator('body'))
      .toContainText(/electronics/i);

    await page.screenshot({
      path: 'verification/02-category-navigation.png',
      fullPage: true
    });
  });

  test('03 - Search Functionality', async ({ page }) => {
    const searchTerm = 'laptop';

    const searchBox = page.getByRole(
      'searchbox',
      { name: /search/i }
    );

    await searchBox.fill(searchTerm);
    await searchBox.press('Enter');

    await page.waitForLoadState('domcontentloaded');

    await expect(page).toHaveURL(/\/s\?/i);

    await expect(page.locator('body'))
      .toContainText(/laptop/i);

   
    await page.screenshot({
      path: 'verification/03-search-functionality.png',
      fullPage: true
    });
  });

});
