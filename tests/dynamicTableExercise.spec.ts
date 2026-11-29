import { test, expect, Locator } from "@playwright/test";

test("Verify CPU load of Chrome process", async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/");

    const table: Locator = page.locator("#taskTable tbody");
    await expect(table).toBeVisible();

    const rows: Locator[] = await table.locator("tr").all();

    //CPU load of Chrome process: 8.6%

    let cpuLoad: string = '';
    for (let row of rows) {
        const processname: string = await row.locator('td').nth(0).innerText();
        if (processname === "Chrome") {
            cpuLoad = await row.locator("td", { hasText: "%" }).innerText();
            break;
        }
    }
    console.log("CPU Load of chrome from table is " + cpuLoad);

    const chromeCpuLoad: string = await page.locator("(//*[@id='displayValues']//strong)[1]").innerText();
    expect(cpuLoad).toBe(chromeCpuLoad);

});

test("Verify Memory Size of Firefox process",async({page})=>
{
    await page.goto("https://testautomationpractice.blogspot.com/");

    const table:Locator=page.locator("#taskTable tbody");
    await expect(table).toBeVisible();

    const rows:Locator[]=await table.locator("tr").all();

    let memory:string='';

    const headers:string[]=await page.locator("#taskTable thead tr th").allInnerTexts();

    const index:number=headers.findIndex(header=> header.trim()==="Memory (MB)");
    for(let row of rows)
    {
        const processName=await row.locator("td").nth(0).innerText();
        if(processName==="Firefox")
        {
            memory=await row.locator("td").nth(index).innerText();
            break;
        }
    }

    const firfoxMemory:string=await page.locator("#displayValues .firefox-memory").innerText();
    expect(firfoxMemory).toBe(memory);

});

//Network speed of Chrome process: 3.0 Mbps
test("Verify Network speed of chrome process",async({page})=>
{
    let networkSpeed="";
    await page.goto("https://testautomationpractice.blogspot.com/");
    const webTable:Locator=page.locator("#taskTable tbody");
    await expect(webTable).toBeVisible();
    const rows:Locator[]=await webTable.locator("tr").all();
    for(let row of rows)
    {
        const procename=await row.locator("td").nth(0).innerText();
        if(procename==="Chrome")
        {
            networkSpeed=await row.locator("td",{hasText:"Mbps"}).innerText();
            break;
        }
    }

    let expectedNetwordSpeed=await page.locator("#displayValues .chrome-network").innerText();
    expect(expectedNetwordSpeed).toBe(networkSpeed);
})

//Disk space of Firefox process: 0.80 MB/s

test("Verify disc space of firefox",async({page})=>
{
    let actualDiscSpace="";
    await page.goto("https://testautomationpractice.blogspot.com/");
    const webTable:Locator=page.locator("#taskTable tbody");
    await expect(webTable).toBeVisible();
    const headers:string[]=await page.locator("#taskTable thead th").allInnerTexts();
    const expectedIndex=headers.findIndex(header=>header.trim()==="Disk (MB/s)");
    const rows:Locator[]=await webTable.locator("tr").all();
    for(let row of rows)
    {
        let processname=await row.locator("td").nth(0).innerText();
        if(processname==="Firefox")
        {
            actualDiscSpace=await row.locator("td").nth(expectedIndex).innerText();
            break;
        }
    }

    const expectedDiscSpace:string=await page.locator("#displayValues .firefox-disk").innerText()
    expect(expectedDiscSpace).toBe(actualDiscSpace);
});