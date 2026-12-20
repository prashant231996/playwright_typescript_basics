import {test,expect,Locator} from "@playwright/test";

/*
Playwright performs a range of actionability checks on the elements before making actions to ensure these actions behave as expected.
It auto-waits for all the relevant checks to pass and only then performs the requested action. 
If the required checks do not pass within the given timeout, action fails with the TimeoutError.
*/

test("Auto Waiting and forcing",async({page})=>
{
    //Setting timeout individually for particular test
    //OVERRIDE IN TEST
    /*
      This timeout will override if any global timeout is set in playwright.config.ts file
    */
    test.setTimeout(50000); //Setting 50 seconds timeout for Auto Waiting test

    /*
    Marks a test as "slow". Slow test will be given triple the default timeout.
    If default time is 30 seconds, Applying slow method for test it will give default timeout as 90 seconds for that test
    */
    //test.slow();

    await page.goto("https://demowebshop.tricentis.com/");

    //Assertion==> Auto Wait Works
    //OVERRIDE IN TEST ASSERTION
    /*
      This timeout will override if any global timeout for assertion is set in playwright.config.ts file
    */
    await expect(page).toHaveTitle("Demo Web Shop",{timeout:20000});

    await expect(page.getByText('Welcome to our store')).toBeVisible({timeout:20000});

    const searchBox:Locator=page.locator('input#small-searchterms');
    const searchBtn:Locator=page.locator("input[value='Search']");

    //Actions==> Auto Wait Works
    await searchBox.fill('Laptop');
    await searchBtn.click();

    //force==> force action will not do actionability checks
    // await searchBox.fill('Laptop',{force:true});
    // await searchBtn.click({force:true});

});