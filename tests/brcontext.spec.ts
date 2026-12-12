import {test,expect,Page,chromium,firefox,webkit} from "@playwright/test";


//Browser => Context/Contexts => page/pages
//Browser==> chromium, firefox, webkit
//Contexts==>We can have multiple contexts for multiple users/app for same browser
//provide a way to operate in multiple independant browser sessions
//page==> Tab, Window, Pop-Pup

test("Browser Context Demo",async()=>
{
    //To launch chrome brwser
    const browser=await chromium.launch();

    //To launch firefox browser
    //const browser=await firefox.launch();

    //To launch webkit browser
    //const browser=await webkit.launch();

    const context=await browser.newContext();

    const page1=await context.newPage();

    const page2=await context.newPage();

    console.log("Number of pages created are "+context.pages().length);

    await page1.goto("https://testautomationpractice.blogspot.com/");
    await expect(page1).toHaveTitle("Automation Testing Practice");

    await page2.goto("https://www.geeksforgeeks.org/software-testing/selenium-scrolling-a-web-page-using-java/");
    await expect(page2).toHaveTitle("Selenium Scrolling a Web Page using Java - GeeksforGeeks");

});