import {expect,test,Locator} from "@playwright/test";

test("Hard Vs Soft Assertions",async({page})=>
{
    await page.goto("https://demowebshop.tricentis.com/");

    const demoShopLogo:Locator=page.getByAltText("Tricentis Demo Web Shop");

    //Hard Assertions
    // await expect(page).toHaveTitle("Demo Web Shop");
    // await expect(page).toHaveURL("https://demowebshop.tricentis.com/");
    // await expect(demoShopLogo).toBeVisible();

    //Soft Assertions
    await expect.soft(page).toHaveTitle("Demo Web Shop2");
    await expect.soft(page).toHaveURL("https://demowebshop.tricentis.com/");
    await expect.soft(demoShopLogo).toBeVisible();
})