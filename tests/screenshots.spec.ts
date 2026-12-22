import { test, expect, Locator } from "@playwright/test";

test("screenshots demo", async ({ page }) => {
    await page.goto("https://demowebshop.tricentis.com/");

    const timestamp = Date.now();

    //Page Screenshot
    await page.screenshot({ path: 'screenshots/homepage' + timestamp + '.png' });

    //Full page screenshot
    await page.screenshot({ path: 'screenshots/homepageFullPage' + timestamp + '.png', fullPage: true });

    //WebElement screenshot
    const logoElement: Locator = page.getByAltText("Tricentis Demo Web Shop");
    await logoElement.screenshot({ path: 'screenshots/logoelement' + timestamp + '.png' });

    const featureProducts: Locator = page.locator(".home-page-product-grid");
    await featureProducts.screenshot({ path: 'screenshots/featureProducts' + timestamp + '.png' });
});

test("screenshots from config", async ({ page }) => {
    await page.goto('https://www.demoblaze.com/index.html');
    await expect(page.getByRole('link', { name: 'PRODUCT STORE' })).toBeVisible();
    await page.getByRole('link', { name: 'Log in' }).click();
    await page.locator('#loginusername').fill('pavanol');
    await page.locator('#loginpassword').fill('test@123');
    await page.getByRole('button', { name: 'Log in' }).click();
    await expect(page.getByRole('link', { name: 'Welcome pavanol' })).toBeVisible();
    await page.getByRole('link', { name: 'Log out' }).click();
})