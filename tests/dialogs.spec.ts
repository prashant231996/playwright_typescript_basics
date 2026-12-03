//alert(),Confirmation(),propmt()==>Tyes of dialog/JSAlert
//1) By default dialogs are auto dismissed by playwright, so you don't need to handle them separatly.
//2) However, you can register a dialog handler before the action that triggeres the dialog to either
//dialog.accept() or dialog.dismiss() it.

import { test, expect, Locator } from "@playwright/test";

test("Handling simple alert/dialog", async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/");

    //We need to add this content before even which trigger dialog even
    page.on('dialog', (dialog) => {
        console.log("Dialog type is "+dialog.type());
        expect(dialog.type()).toContain("alert");
        console.log("Message present over dialog is "+dialog.message());
        expect(dialog.message()).toContain("I am an alert box!");
        dialog.accept()
    });

    await page.locator("#alertBtn").click();//opens dialog
})

test("Verify handling confirmation dialog/alert",async({page})=>
{
    await page.goto("https://testautomationpractice.blogspot.com/");

    page.on('dialog',(dialog)=>
    {
        console.log("Dalog type is "+dialog.type());
        expect(dialog.type()).toContain('confirm');
        console.log("Message present over dialog is "+dialog.message());
        expect(dialog.message()).toContain("Press a button!");
        //dialog.accept();//Accept dialog
        dialog.dismiss()//Dismiss dialog
    });

    await page.locator("#confirmBtn").click(); //Trigger confirmation dialog event
    const actualResult:string=await page.locator("#demo").innerText();
    await expect(page.locator("#demo")).toHaveText("You pressed Cancel!");
    expect(actualResult).toBe("You pressed Cancel!");
})

test("Verify handlng propm dialog/alert",async({page})=>
{
    await page.goto("https://testautomationpractice.blogspot.com/");

    page.on('dialog',dialog=>
    {
        console.log("Type of dialog is "+dialog.type());
        expect(dialog.type()).toBe('prompt');
        console.log("Message present over prompt is "+dialog.message());
        expect(dialog.message()).toBe("Please enter your name:");
        //Verify default value present at propmt
        const defaultValue:string=dialog.defaultValue();
        expect(defaultValue).toBe("Harry Potter");
        //Enter some value in prompt input box
        dialog.accept('Prashant');  //If you want to pass some text, so taht you need to pass at the time of accepting dialog itself
    }
    )

    await page.locator("button[onclick='myFunctionPrompt()']").click();//Evene which trigger propt alert
    await expect(page.locator("#demo")).toHaveText("Hello Prashant! How are you today?");
})