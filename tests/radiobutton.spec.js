
import { test, expect } from '@playwright/test';

// test.beforeEach - runs before every test in this file
test.beforeEach(async ({ page }) => {

    await page.goto("https://register.rediff.com/register/register.php?FormName=");

});

test("Radio button", async ({ page }) => {

    // Locate the Female radio button
    let femaleradio = page.getByLabel("Female");

    // Verify whether radio button is checked or not
    let femalecheck = await femaleradio.isChecked();

    // If NOT selected, click to select it
    if (femalecheck == false) {

        await femaleradio.check();

    }

    await page.waitForTimeout(2000);

    // Assertion - verify that the radio button is selected
    await expect(femaleradio).toBeChecked();

});
