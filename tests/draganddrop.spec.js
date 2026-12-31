import { test, expect } from '@playwright/test';

test('Double and Right click', async ({ page }) => {

    await page.goto("https://webdriveruniversity.com/Actions/index.html");
    await page.waitForLoadState(); // Wait until the page finishes loading

    await page.locator("#draggable").dragTo
})