import { test, expect, Locator } from "@playwright/test";

test("Handling authenticated pop pup", async ({ browser }) => {
    const context = await browser.newContext({ httpCredentials: { username: 'admin', password: 'admin' } });
    const page = await context.newPage();
    //Handling authenticated windows
    //Approch 01==> Give usernmae & password along with url
    /*
    SYNTAX==> https://username:password@URL
    EG: https://admin:admin@the-internet.herokuapp.com/basic_auth

    */
    /*await page.goto("https://admin:admin@the-internet.herokuapp.com/basic_auth");
    await page.waitForLoadState();  //Wait for page to load completely

    const basicAuthHeader:Locator=page.locator("h3");
    const cogratsText:Locator=page.locator("#content p");
    await expect(basicAuthHeader).toHaveText("Basic Auth");
    await expect(cogratsText).toHaveText("Congratulations! You must have the proper credentials.");
    */

    //Approch 02==> Pass the login credentials along with the browser context
    await page.goto("https://the-internet.herokuapp.com/basic_auth");
    await page.waitForLoadState();  //Wait until page is loaded completly
    const basicAuthHeader: Locator = page.locator("h3");
    const cogratsText: Locator = page.locator("#content p");
    await expect(basicAuthHeader).toHaveText("Basic Auth");
    await expect(cogratsText).toHaveText("Congratulations! You must have the proper credentials.");


}
);

