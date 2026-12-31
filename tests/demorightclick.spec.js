
import { test, expect } from '@playwright/test';

test('Double and Right click', async ({ page }) => {

    await page.goto("https://demoqa.com/buttons");
    await page.waitForLoadState(); // Wait until the page finishes loading

    // ----- DOUBLE CLICK -----
    await page.locator("#doubleClickBtn").dblclick(); // Perform double click

    await expect(page.locator("#doubleClickMessage"))
        .toHaveText("You have done a double click"); // Verify text after double click

    await page.waitForTimeout(2000);

    // ----- RIGHT CLICK -----
    await page.locator("#rightClickBtn").click({ button: 'right' }); // Perform right click

    await expect(page.locator("#rightClickMessage"))
        .toHaveText("You have done a right click"); // Verify right click

    await page.waitForTimeout(2000);

    // Click (id is dynamic)
    await page.getByRole('button', { name: 'Click Me', exact: true }).click();
    // Find the button whose text is exactly "Click Me"

});
