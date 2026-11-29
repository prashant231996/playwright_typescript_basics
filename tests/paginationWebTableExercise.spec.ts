import { test, expect, Locator } from "@playwright/test";

test("Verify content from pagination table", async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/");
    const table: Locator = page.locator("#productTable tbody");
    expect(table).toBeVisible();
    const pages: Locator[] = await page.locator("#pagination a").all();
    const noOfPages: number = pages.length;
    for(let i=0;i<noOfPages;i++)
    {
        await pages[i].click();
        const rows: Locator[] = await table.locator("tr").all();
        for(let row of rows)
        {
            const cells:Locator[]=await row.locator("td").all();
            for(let i=0;i<cells.length;i++)
            {
                if(i===cells.length-1)
                {
                    await cells[i].locator("input").check();
                }
                else{
                    console.log(await cells[i].innerText()+"\t");
                }
            }
            console.log("\n");
        }
    }

})