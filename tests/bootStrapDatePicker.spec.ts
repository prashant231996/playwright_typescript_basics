import {test,expect,Locator} from "@playwright/test";

test("Handling BooStrap Date Picker",async({page})=>
{
    await page.goto("https://www.booking.com/");
    //Click on date picker to open date container
    await page.waitForTimeout(5000);
    const datePicker:Locator=page.getByTestId("searchbox-dates-container");
    await expect(datePicker).toBeVisible();
    await datePicker.click();

    //Select target Check In date
    const checkinYear:string="2027";
    const checkinMonth:string="December";
    const checkinDate:string="21";

    const yearAndMonth:Locator=page.locator('.d7bd90e008  h3').first();
    await expect(yearAndMonth).toBeVisible();
    let isDateChecked:boolean=false;
    //Select checkin year and month
    while(true)
    {
    const currantMonth:string=(await yearAndMonth.innerText()).split(" ")[0];
    const currantYear:string=(await yearAndMonth.innerText()).split(" ")[1];

    if(currantMonth===checkinMonth && currantYear===checkinYear)
    {
        break;
    }
    const nextMonth:Locator=page.locator("button[aria-label='Next month']");
    await nextMonth.click();
    }

    //Select check in date
    const dates:Locator[]=await page.locator(".b8fcb0c66a").first().locator("td").all();
    for(let date of dates)
    {
        const currantDate:string=await date.innerText();
        if(currantDate===checkinDate)
        {
            await date.click();
            isDateChecked=true;
            break;
        }
    }

    await page.waitForTimeout(5000);
    //Assertion
    expect(isDateChecked).toBeTruthy();

    await page.waitForTimeout(5000);
    //Select target Check Out date
    const checkoutYear:string="2028";
    const checkoutMonth:string="February";
    const checkoutDate:string="26";

    const checkoutYearAndMonth:Locator=page.locator('.d7bd90e008  h3').last();
    await expect(checkoutYearAndMonth).toBeVisible();
    let isCheckoutDateChecked:boolean=false;
    //Select checkin year and month
    while(true)
    {
    const currantMonth:string=(await checkoutYearAndMonth.innerText()).split(" ")[0];
    const currantYear:string=(await checkoutYearAndMonth.innerText()).split(" ")[1];

    if(currantMonth===checkoutMonth && currantYear===checkoutYear)
    {
        break;
    }
    const nextMonth:Locator=page.locator("button[aria-label='Next month']");
    await nextMonth.click();
    }

    //Select check in date
    const checkoutDates:Locator[]=await page.locator(".b8fcb0c66a").last().locator("td").all();
    for(let date of dates)
    {
        const currantDate:string=await date.innerText();
        if(currantDate===checkoutDate)
        {
            await date.click();
            isCheckoutDateChecked=true;
            break;
        }
    }

    await page.waitForTimeout(5000);
    expect(isCheckoutDateChecked).toBeTruthy();
})