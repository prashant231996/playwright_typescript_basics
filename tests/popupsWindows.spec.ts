import {test,expect,chromium, Locator} from "@playwright/test";

test("Handling Pop Pup Windows",async({browser})=>
{
    const context=await browser.newContext();

    const page=await context.newPage();
    await page.goto("https://testautomationpractice.blogspot.com/");

    //Handling multiple window pop pups
    const popPupWindowBtn:Locator=page.locator("#PopUp");

   // await page.waitForEvent('popup'); 
   // await popPupWindowBtn.click();

   const [popupWindow]=await Promise.all([page.waitForEvent('popup'),popPupWindowBtn.click()]);

   //Approch 01 ==> By using context()
   const allPopUpWindows=context.pages();
   console.log("Number of pages available are "+allPopUpWindows.length);
   console.log("Title of parent window is "+await allPopUpWindows[0].title());
   console.log("Title of popup window is "+await allPopUpWindows[1].title());

   //Approch 02 
   console.log("Page 01 Title "+await page.title());
   console.log("Popup window title "+await popupWindow.title());

   //Doing action over pop pup window
   for(const window of allPopUpWindows)
   {
    const titile=await window.title();
    if(titile.includes("Selenium"))
    {
        const getStratedBtn:Locator=window.locator("a.selenium-green-on-white");
        await getStratedBtn.click();
        await window.waitForTimeout(5000);
        await expect(window).toHaveTitle("Getting started | Selenium");
        await window.close(); //This will close window
    }
   }


})