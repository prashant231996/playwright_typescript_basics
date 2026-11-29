import { test, expect, Locator } from "@playwright/test";

test.beforeEach("Navigate to blazeDemo website", async ({ page }) => {
    await page.goto("https://blazedemo.com/");
    await expect(page).toHaveTitle("BlazeDemo");
    const header: String = await page.locator(".container h1").innerText();
    await expect(header).toContain("Welcome to the Simple Travel Agency!");

});

test("Verify flight purchace scenario", async ({ page }) => {
    const departDropDowm: Locator = page.locator("select[name=fromPort]");
    const destinationDropDown: Locator = page.locator("select[name=toPort]");
    await departDropDowm.selectOption({ value: "Boston" });
    await destinationDropDown.selectOption({ value: "London" });
    const findFlightBtn: Locator = page.locator("input[value='Find Flights']");
    await expect(findFlightBtn).toBeVisible();
    await findFlightBtn.click();
    const table: Locator = page.locator(".table tbody");
    await expect(table).toBeVisible();
    const rows: Locator[] = await table.locator("tr").all();
    const rowNum: number = rows.length;
    let prices: number[] = [];
    for (let i = 0; i < rowNum; i++) {
        const cells: Locator[] = await rows[i].locator("td").all();
        const price: number = parseInt((await cells[cells.length - 1].innerText()).slice(1));
        prices.push(price);
    }

    prices = prices.sort()
    const minPrice = prices[0];
    let isFound: boolean = false;
    for (let row of rows) {
        const cells:Locator[]=await row.locator("td").all();
        const price: number = parseInt((await cells[cells.length-1].innerText()).slice(1));
        if (price === minPrice) {
            await row.locator("td").nth(0).click();
            await page.waitForTimeout(4000);
            isFound = true;
            break;
        }
    }

    if (!isFound) {
        console.log("Flight with minimum price not found!!")
    }
    else {
        console.log("Flight with minimum price is found!!");
    }

    const reservationHeader:Locator=page.locator("h2");
    await expect(reservationHeader).toBeVisible();

    //Fill reservation Form

    await page.locator("#inputName").fill("Prashant More");
    await page.locator("#address").fill("Dhanori");
    await page.locator("#city").fill("Pune");
    await page.locator("#state").fill("Maharashtra");
    await page.locator("#zipCode").fill("12345");
    await page.locator("#cardType").selectOption({value:"dinersclub"});
    await page.locator("#creditCardNumber").fill("1234569");
    await page.locator("#creditCardMonth").fill("11");
    await page.locator("#creditCardYear").fill("2026");
    await page.locator("#nameOnCard").fill("Prashant More");
    await page.locator("input[value='Purchase Flight']").click();
    const confirmationHeader:Locator=await page.locator("h1");
    await expect(confirmationHeader).toHaveText("Thank you for your purchase today!");
});