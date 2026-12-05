//IFRAME==>
/*
An iframe (short form "inline frame") is an HTML element that allows you to embedded another HTML document within the currant document.
IFrames are commonly used to embed external content such as videos,maps, or other web pages into a web page without affecting parent document.
*/
import {test,expect,Locator} from "@playwright/test";

test("frames demo",async({page})=>
{
    await page.goto("https://ui.vision/demo/webtest/frames/");
    //Total number of frames present in document
    const frames= page.frames(); //It will retrun an array of frames attched to the page
    console.log("Number of frames are "+frames.length);

    //-----Approch 01: Using page.frame();---- here we can identify frame using url or name of frame
    const frame=page.frame({url:'https://ui.vision/demo/webtest/frames/frame_1'});
    if(frame)
    {
        //Approch 01 to interact
        await frame.locator("input[name='mytext1']").fill("Prashant");
        //Approch 02 to interact 
        //await frame.fill("input[name='mytext1']","Prashant");

    }
    else{
        console.log("Frame is not available");
    }

    //Approch to locating frame using page.frameLocator({Locator of particular frame})
    const frame01=page.frameLocator("frame[src='frame_1.html']");
    await frame01.locator("input[name='mytext1']").fill("Om Prashant More");
});

test("Handler inner/child frames",async({page})=>
{
    await page.goto("https://ui.vision/demo/webtest/frames/");

    //Identify frame using page.framelocator() method==>Here we can locate the frame using any attribute of frame
    const frame3=page.frame({url:'https://ui.vision/demo/webtest/frames/frame_3'});
    //const frame3=page.frameLocator("frame[src='frame_3.html']");
    if(frame3)
    {
    await frame3.locator("input[name='mytext3']").fill("frame 03 input box!!");
    const childframes=frame3.childFrames();
    console.log("No of child frames present under frame 3 are "+childframes.length);
    //Interact with child frame
    const childframe=childframes[0];
    const iAmHumanRadioBtn:Locator=childframe.getByLabel('I am a human');
    await iAmHumanRadioBtn.check();
    await expect(iAmHumanRadioBtn).toBeChecked();
    }
    else{
        console.log("frame is not available!!");
    }




})