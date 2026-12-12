import { test, expect, Locator } from "@playwright/test";

test("Verify handling frames and inner frames", async ({ page }) => {
    await page.goto("https://ui.vision/demo/webtest/frames/");

    //Frame 01
    const frame1 = page.frame({ url: 'https://ui.vision/demo/webtest/frames/frame_1' });
    if (frame1) {
        const frame1inputbox: Locator = frame1.locator("input[name='mytext1']");
        await frame1inputbox.fill("FRAME 01");
        await expect(frame1inputbox).toHaveValue("FRAME 01");
    }
    else {
        console.log("FRAME 01 is not availabl!!!");
    }

    //Frame 02
    const frame2 = page.frame({ url: 'https://ui.vision/demo/webtest/frames/frame_2' });
    if (frame2) {
        const frame2InputBox: Locator = frame2.locator("input[name='mytext2']");
        await frame2InputBox.fill("FRAME 02");
        await expect(frame2InputBox).toHaveValue("FRAME 02");
    }
    else {
        console.log("FRAME 02 is not available!!!");

    }

    //Frame 03
    const frame3 = page.frame({ url: 'https://ui.vision/demo/webtest/frames/frame_3' });
    if (frame3) {
        const frame3inputbox = frame3.locator("input[name='mytext3']");
        await frame3inputbox.fill("FRAME 03");
        await expect(frame3inputbox).toHaveValue("FRAME 03");
        //Handling inner frames
        const childFrames = frame3.childFrames();
        console.log("Child frames present under frame 03 are " + childFrames.length);
        //Interacting with child frame
        const childframe = childFrames[0];
        const webAutomationRadioBtn: Locator = childframe.getByLabel("General Web Automation");
        await webAutomationRadioBtn.click();
        await expect(webAutomationRadioBtn).toBeChecked();
    }
    else {
        console.log("Frame 03 is not available!!");
    }

    //Frame 04
    const frame4 = page.frame({ url: 'https://ui.vision/demo/webtest/frames/frame_4' });
    if (frame4) {
        const frame4inputbox = frame4.locator("input[name='mytext4']");
        await frame4inputbox.fill("FRAME 04");
        await expect(frame4inputbox).toHaveValue("FRAME 04");
    }
    else {
        console.log("Frame 04 is not available!!");
    }

    //FRAME 05
    const frame5=page.frame({url:'https://ui.vision/demo/webtest/frames/frame_5'});
    if(frame5)
    {
        const frame5inputbox:Locator=frame5.locator("input[name='mytext5']");
        await frame5inputbox.fill("FRAME 05");
        await expect(frame5inputbox).toHaveValue("FRAME 05");
        //click link present in frame 05
        const linkLocator:Locator=frame5.getByText("https://a9t9.com");
        await linkLocator.click();
        //Waiting 5 seconds for page to load
        await frame5.waitForTimeout(5000);
        //Asserting after page load icon is visible on page or not
        const logoIcon=frame5.getByAltText("Ui.Vision by a9t9 software - Image-Driven Automation");
        await expect(logoIcon).toBeVisible();
    }
    else
    {
        console.log("Frame 05 is not available!!");
    }




})