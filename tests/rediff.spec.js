
import { test } from '@playwright/test';


test("locators", async ({ page }) => {

    await page.goto("https://register.rediff.com/register/register.php");

    await page.getByRole("textbox", { name: "Full Name" }).fill("Albin");

    await page.getByPlaceholder("Enter Rediffmail ID").fill("albin123");

    await page.getByLabel("male",{exact:true}).click();  // radio button

    await page.getByAltText("Rediffmail").click();  // logo

    // await page.getByText("Rediff Home").click();  // rediff home link

    // await page.getByTitle("Rediff Home").click();  // rediff home link

});
