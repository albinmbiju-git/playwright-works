import test, { expect } from "@playwright/test";
//import { beforeEach } from "node:test";

test.beforeEach(async({page})=>{
    await page.goto("https://demo.automationtesting.in/Alerts.html") ;
});

test("simple alert",async({page})=>{
    //alerts should be handled before they appear
    await page.on('dialog',async dlg=>{
        
     //consloe.log(dlg.type());
    expect(dlg.type()).toContain("alert");
    //consloe.log(dlg.message());
    expect(dlg.message()).toContain("I am an alert box!");
    await page.waitForTimeout(2000);
    await dlg.accept();
    });

    await page.getByRole("button",{name:"click the button to display an  alert box:"}).click();
});

test("Confirmation alert",async({page}) => {
    await page.getByRole("Link",{name : "Alert with OK & Cancel "}).click();
    page.on('dialoge',async dlg => {
        //Listen and handle popup
        expect(dlg.type()).toContain("confirm");             // verify that the popup is a simple a,,ert or not 
        console.log(dlg.message());                          //print alert message
        expect(dlg.message()).toContain("Press a Button !");
        await page.waitForTimeout(2000);
        dlg.accept();
        //dialog.dismiss();
    });
    await page.getByRole("button",{name:"click the button to display a confirm box:"}).click();
    await expect(page.locator("#demo")).toHaveText("You pressed Ok");
});

//Prompt Alert

let inputvalue = "sree";
test.only("prompt alert", async ({ page }) => {
    await page.getByRole("link", { name: "Alert with Textbox" }).click();
    page.on('dialog', async dlg => {
        // Listen and handle popup
        expect(dlg.type()).toContain("prompt");

        console.log(dlg.message());

        expect(dlg.message()).toContain("Please enter your name");

        await dlg.accept(inputvalue);
    });

    await page.getByRole("button", {
        name: "click the button to demonstrate the prompt box"
    }).click();

    await expect(page.locator("#demo1"))
        .toHaveText(`Hello ${inputvalue} How are you today`);
});