import {test,expect,Locator} from "@playwright/test";

test("PlayWright Assertion Demo",async({page})=>
{
    await page.goto("https://demowebshop.tricentis.com/");

    //1) Auto-retrying assertions (automatically retries until it passes or times out)
    //Auto-retry: Waits for the element to be visible and have the expected text

    await expect(page).toHaveTitle("Demo Web Shop");

    await expect(page.getByText('Welcome to our store')).toBeVisible();

   //2) Non-retrying assertions (execute immediatly, no retry)

   const title=await page.title();
   expect(title.includes('Demo')).toBeTruthy(); //no auto retry

   const welcomeText: string | null=await page.getByText('Welcome to our store').textContent();
   expect(welcomeText).toContain('Welcome');  //Non retrying 

   //3) Negating matcher (Applicable for both auto retrying as well as non retrying assertions)

//    await expect(page.getByText('Welcome to our store')).not.toBeVisible(); //Auto retry
//    expect(welcomeText).not.toContain("Welcome");  //no auto retry

   await page.waitForTimeout(5000);
});