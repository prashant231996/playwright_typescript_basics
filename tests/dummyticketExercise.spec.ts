import {test,expect,Locator, Page} from "@playwright/test";

async function selectDepartDate(page:Page,noOfDaysFromToday:number) {
    const targetDate=new Date();
    targetDate.setDate(targetDate.getDate()+noOfDaysFromToday);
    const nowDate=new Date();
    const isNextMonth:boolean=targetDate.getMonth() !== nowDate.getMonth();
    const isNextYear:boolean=targetDate.getFullYear() !== nowDate.getFullYear();
    const departDatePicker:Locator=page.locator("#departon");
    await expect(departDatePicker).toBeVisible();
    await departDatePicker.click();
    const selectMonthDropdown:Locator=page.locator("select[aria-label='Select month']");
    const selectYearDropdown:Locator=page.locator("select[aria-label='Select year']");
    await selectMonthDropdown.selectOption({index:isNextMonth?1:0});
    await selectYearDropdown.selectOption({index:isNextYear?1:0});
    const dates:Locator[]=await page.locator("table.ui-datepicker-calendar td:not(.ui-state-disabled)").all();
    let expected_date:string=String(targetDate.getDate());
    let isDepartDateSelected:boolean=false;
    for(let date of dates)
    {
        let currantDate:string=await date.innerText();
        if(currantDate===expected_date)
        {
            await date.click();
            isDepartDateSelected=true;
            break;
        }
    }
    expect(isDepartDateSelected).toBeTruthy();
}

test("Verify dummy ticket website",async({page})=>
{
    await page.goto("https://www.dummyticket.com/dummy-ticket-for-visa-application/");
    await expect(page).toHaveTitle("Dummy ticket for applying visa - Verifiable flight reservation for embassy");
    const dummyTckeForVisaRadioBtn:Locator=page.locator("#product_549");
    await expect(dummyTckeForVisaRadioBtn).toBeVisible();
    await dummyTckeForVisaRadioBtn.check();
    await expect(dummyTckeForVisaRadioBtn).toBeChecked();
    const firstName:Locator=page.locator("#travname");
    await firstName.fill("Prashant");
    await expect(firstName).toHaveValue("Prashant");
    const lastName:Locator=page.locator("#travlastname");
    await lastName.fill("More");
    await expect(lastName).toHaveValue("More");
    //Select Date Of Birth
    const dobInpuBox:Locator=page.locator("#dob");
    await dobInpuBox.click();
    const selectMonthDropdown:Locator=page.locator("select[aria-label='Select month']");
    await selectMonthDropdown.selectOption({value:'5'});
    const selectYearDropown:Locator=page.locator("select[aria-label='Select year']");
    await selectYearDropown.selectOption({value:'2013'})
    let expecteddate:string="27";
    let isDateClicked:boolean=false;
    const dates:Locator[]=await page.locator("table.ui-datepicker-calendar td").all();
    for(let date of dates)
    {
        let currantdate=await date.innerText();
        if(currantdate===expecteddate)
        {
            await date.click();
            isDateClicked=true;
            break;
        }
    }
    expect(isDateClicked).toBeTruthy();
    //Select sex
    const maleSexRadio:Locator=page.locator("#sex_1");
    await maleSexRadio.check();
    await expect(maleSexRadio).toBeChecked();
    //Fill Travel Details
    const tripTypeRadioBtn:Locator=page.locator("#traveltype_1");
    await tripTypeRadioBtn.check();
    await expect(tripTypeRadioBtn).toBeChecked();
    const fromCity:Locator=page.locator("#fromcity");
    await fromCity.fill("Ichalkaranji");
    const toCity:Locator=page.locator("#tocity");
    await toCity.fill("Pune");
    await selectDepartDate(page,7);
    //Fill Delivery Options
    const purposeOfDummyTicketDropDown:Locator=page.locator("#reasondummy");
    await purposeOfDummyTicketDropDown.selectOption({label:'Prefer not to say'});
    const deliveryMethodRadioBtn=page.locator("#deliverymethod_1");
    await deliveryMethodRadioBtn.click();
    //Fill Billing details
    const billingEmail:Locator=page.locator("billing_email");
    await billingEmail.fill("test@testing.com");
    const billingCountryDropDown:Locator=page.locator("#billing_country");
    await billingCountryDropDown.selectOption({value:'CN'});
    const billingAdress:Locator=page.locator("input#billing_address_1");
    await billingAdress.fill("Lakshmi Emerald Lohgaon");
    const billingCity:Locator=page.locator("input#billing_city");
    await billingCity.fill("Pune");

    
})