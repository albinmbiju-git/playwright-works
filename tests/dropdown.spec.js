test.beforeEach(async({page})=>{
    await page.goto("https://register.rediff.com/register/register.php?FormName=user_details");
});

     await page.getByRole("textbox",{name:"Full Name"}).fill("lakshmi");

     await page.getByPlaceholder("Enter Rediffmail ID").fill("lakshmi@123");

    await page.getByLabel("Female").click();//---radio button

    //await page.getByAltText("Rediffmail").click(); //logo 

    // --- Select Day using dropdown value ---
    
    // let daydropdown = page.locator('select[class="day"]');
    let daydropdown = page.locator('.day');

    await daydropdown.selectOption("02");
    await page.waitForTimeout(2000);

    // --- Select Month using dropdown text(label) ---

    let monthdropdown = page.locator('select[class="middle month"]');
    await monthdropdown.selectOption({ label: "JUN" });
    await page.waitForTimeout(2000);

    // --- Select Year using dropdown index ---

    let yeardropdown = page.locator('xpath=/html/body/div[2]/div[2]/form/div/div[8]/select[3]');
    await yeardropdown.selectOption({ index: 2 });
    await page.waitForTimeout(2000);

    // To print the selected values

    const dayvalue = await daydropdown.inputValue();
    console.log("selected date: " + dayvalue);

    const dayoptions=await page.locator