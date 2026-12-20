import {test,expect,Locator,chromium} from "@playwright/test";

test("Handling tabs",async()=>
{
    //Create browser
    const browser=await chromium.launch();
    //Create context
    const context=await browser.newContext();
    //Create pages
    const parentPage=await context.newPage();
    
    await parentPage.goto("https://testautomationpractice.blogspot.com/");

    const newTabBtn:Locator=parentPage.locator("button[onclick='myFunction()']");

    //await context.waitForEvent('page');

    //await newTabBtn.click(); //Opens new tab/new page

    //2 statements should go parallely
    //Promiss.all() method will contains an array of promises
    const [childPage]=await Promise.all([context.waitForEvent('page'),newTabBtn.click()]); 

    //Approch 01==> Using Context ==>Switch between pages and get titles
    const pages=context.pages(); //return an array of page
    console.log("Number of pages created "+pages.length);

    console.log("Title of 1st page "+await pages[0].title());
    console.log("Title of child page "+await pages[1].title());

    //Approch 02  Alternate
     console.log("Title of 1st page with 2nd approch "+await parentPage.title());
    console.log("Title of 2nd page with 2nd approach "+await childPage.title());




});