
import { test, expect } from '@playwright/test';

// Set a fixed viewport size
test.use({
    viewport: {
        width: 1536,
        height: 730
    }
});

test("maximize", async ({ page }) => {

    // Print viewport width
    console.log(await page.viewportSize().width);

    // Print viewport height
    console.log(await page.viewportSize().height);

    // Open Facebook
    await page.goto("https://www.facebook.com");

});
