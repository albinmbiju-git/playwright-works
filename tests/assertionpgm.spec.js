import test, { expect } from "@playwright/test";

 test.beforeEach(async({page}) => {
    await page.goto("https://register.rediff.com/register/register.php");
 });

 test("URL verify  " , async ({page}) => {
    await expect(page).toHaveURL("https://register.rediff.com/register/register.php");

 })

 test("Tirle verify " , async ({page}) => {
    await expect(page).toHaveTitle("Rediffmail Free Unlimited Storage");

 })
  test("checkbox is checked",async ({page}) => {
    await expect(page.getByRole("radio",{name : "Male" ,exact : true})).toBeChecked();
  })
   test("create my account button disable",async({page})=>{
    await expect(page.locator("#Register")).toBeDisabled();
   });

  test("create my account button disabled",async({page})=>{
    await expect(page.locator("#Register")).toBeEnabled();
  });
  test("field editable",async ({page}) => {
    await expect(page.getByPlaceholder("Enter your full name")).toBeVisible();
  });
   test("logo visibility",async ({page}) => {
    await expect(page.getByTitle("Rediffmail")).toBeVisible();
   });

    
// test.only - Runs only the selected test, and test.skip - Skips the selected test
// npx playwright test assertionpgm.spec.js --headed --project=chromium

//nonretrying assertions

test.only("nonretrying assertions", async () => {

    // toBe() - Checks for an exact match, case-sensitive.
    let db = "Welcome";
    expect(db).toBe("Welcome");

    // toBeFalsy() - value should be null/undefined/false/0
    let falsevalue = null;
    expect(falsevalue).toBeFalsy();

    // toBeTruthy() - value should not be null/undefined/false/0
    let Password = "abc";
    expect(Password).toBeTruthy();

    // toBeNull() - value should be exactly null
    let nullvalue = null;
    expect(nullvalue).toBeNull();

    // toContain() - string should contain a substring (case-sensitive)
    let message = "account successfully created";
    expect(message).toContain("created");

});

