
import { test, expect } from '@playwright/test';

test("Rishiherbs", async ({ page }) => {

    await page.goto("https://rishiherbalindia.linker.store/");

    const actualtitle = await page.title();
    console.log("page title is:" + actualtitle);

    // Verify page title
    await expect(page).toHaveTitle("Rishi Herbal India");

    // Verify logo is visible
    await expect(
        page.locator('xpath=//*[@id="logo"]/a/img')
    ).toBeVisible();

    // Enter product name in search box
    await page.locator('xpath=//*[@id="search"]/input')
        .fill("shampoo");

    // Click search button
    await page.locator('xpath=//*[@id="search"]/span/button/i')
        .click();

    // Get search result text
    const text = await page.locator(
        'xpath=//*[@id="input-search"]'
    ).textContent();

    // Select sort dropdown
    let sortdropdown = page.locator(
        'xpath=//*[@id="input-sort"]'
    );

    await sortdropdown.selectOption({ index: 2 });

    await page.waitForTimeout(2000);

    // Click product button
    await page.locator(
        'xpath=//*[@id="content"]/div[3]/div[1]/div/div[2]/div/button/span'
    ).click();

});
