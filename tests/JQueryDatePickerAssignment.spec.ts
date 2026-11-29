import {test,Locator,expect} from "@playwright/test";

function toISODate(ddmmyyyy:string):string
{
    const[dd,mm,yyyy]=ddmmyyyy.split("-");
    return `${yyyy}-${mm}-${dd}`;

}

test("Verify JQuery Asignment",async({page})=>
{
    await page.goto("https://testautomationpractice.blogspot.com/");
    await expect(page).toHaveTitle("Automation Testing Practice");
    const datePicker:Locator=page.locator("input#txtDate");
    await datePicker.click();
    const monthDropDown:Locator=page.locator("select[aria-label='Select month']");
    const yearDropDown:Locator=page.locator("select[aria-label='Select year']");

    //Select Month & year values
    await monthDropDown.selectOption({value:"9"});
    await yearDropDown.selectOption({value:"2026"});

    //Select Date
    let isDateChecked:boolean=false;
    const dates:Locator[]=await page.locator(".ui-datepicker-calendar td").all();

    for(let date of dates)
    {
        const curranatDate=await date.innerText();
        if(curranatDate==="23")
        {
            await date.click();
            isDateChecked=true;
            break;
        }
    }

    //Assertion
    expect(isDateChecked).toBeTruthy();
    expect(datePicker).toHaveValue("23/10/2026");
})

test("Verify date range",async({page})=>
{
    await page.goto("https://testautomationpractice.blogspot.com/");
    const startDate:Locator=page.locator("input#start-date");
    const endDate:Locator=page.locator("input#end-date");
    await startDate.fill(toISODate("29-11-2026"));
    await endDate.fill(toISODate("30-11-2026"));
    await page.locator("button.submit-btn").click();
    const resultText:string=await page.locator("#result").innerText();
    expect(resultText).toBe("You selected a range of 1 days.");
})