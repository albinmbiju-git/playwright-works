
import { test, expect } from '@playwright/test';

test('Screenshotpgm', async ({ page }) => {

    await page.goto("https://keralaproperty.in/");

    await page.screenshot({
        path: ".//Screenshot//keralaproperty.png",
        fullPage: true
    }); // Take a full-page screenshot

    const logo = await page.locator('xpath=/html/body/header/div[2]/div/a[1]/img');

    await logo.screenshot({
        path: "./Screenshot/logo.png"
    }); // Take screenshot of the search logo element

});
