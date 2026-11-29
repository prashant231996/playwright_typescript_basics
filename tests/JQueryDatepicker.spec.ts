import { test, expect, Locator, Page } from "@playwright/test";


async function selectDate(targetYear: string, targetMonth: string, targetDate: string, page: Page, isFuture: boolean) {
    //Select expected Year & Month
    while (true) {
        const currantMonth: string | null = await page.locator(".ui-datepicker-month").textContent();
        const currantYear: string | null = await page.locator(".ui-datepicker-year").textContent();

        if (currantMonth === targetMonth && currantYear === targetYear) {
            break;
        }

        if (isFuture) {
            //Future Date
            const nextBtn = page.locator("a.ui-datepicker-next");
            await nextBtn.click();
        }
        else {
            //Past Date
            const prevBtn = page.locator("a.ui-datepicker-prev");
            await prevBtn.click();

        }

    }

    //Select expected Date
    const dates: Locator[] = await page.locator("table.ui-datepicker-calendar td").all();
    for (const date of dates) {
        const dateText: string = await date.innerText();
        if (dateText === targetDate) {
            await date.click();
            break;
        }
    }

    await page.waitForTimeout(5000);



}

test("Verify JQuery Date Picker", async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/");
    const datePicker: Locator = page.locator("input#datepicker");
    await expect(datePicker).toBeVisible();

    //Approch 01==>Using fill methos
    // await datePicker.fill("11/29/2026");
    // console.log("Mentione date is selected !!!")
    // await page.waitForTimeout(5000);

    //Approch 02==> Select target Date
    const year: string = '2025';
    const month: string = 'December';
    const date: string = '21';
    await datePicker.click();  //Openes date picker

    await selectDate(year,month,date,page,false);
    const expectedDate:string="12/21/2025";
    await expect(datePicker).toHaveValue(expectedDate);

})