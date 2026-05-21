import { test, expect } from '@playwright/test';

//Testcase structure in basics
//you can write function in this type as annoymnous function
//by writing "()=>"" instead of "function()"
/*
test('First Playwright test', async function()
{

    //playwright code-
    //step1  -Open the browser
    //step2  -enter username & pass
    //step3  -click login  
});
*/

//These are 2 different ways to kick off your new test automation
/*test ('Browser context declaration Playwright test', async ({browser})=>
{
    //chrome - plugins/ cookies
    const context = await browser.newContext();
    const page = await  context.newPage();
    await page.goto("https://google.com")
    //get page title then assert on the expected title 
    console.log(await page.title());
    await expect(page).toHaveTitle("Google");




});*/

test ('First Playwright test', async ({page})=>
{
    await page.goto("https://rahulshettyacademy.com")  
     //get page title then assert on the expected title
    console.log(await page.title());
    await expect(page).toHaveTitle("Rahul Shetty Academy | QA Automation, Playwright, AI Testing & Online Training");
    const userName = page.locator('#username');
    const password = page.locator('[type="password"]');
    const signIn = page.locator('#signInBtn');
    const cardTitles = page.locator('.card-body a');
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    await userName.fill('Aya Maher');
    await password.fill('1234');
    await signIn.click(); 
    //get text from UI  
    console.log(await page.locator("[style*='block']").textContent());
    await expect(page.locator("[style*='block']")).toContainText('Incorrect');  
    await userName.fill('rahulshettyacademy');
    await password.fill('Learning@830$3mK2');
    await signIn.click(); 
    //Assert after login on the page title
    console.log(await page.title());
    await expect(page).toHaveTitle("ProtoCommerce");
    //locate element when you have multiple elements with the same xpath or css selectors
    //locat 1st element in the array
    //console.log(await cardTitles.first().textContent());
    //locat 2st element in the array
    //console.log(await cardTitles.nth(1).textContent());
    //allTextContents methods doesn't not the global waits like the other methods ex. textContent()
    //So we need to provide wait to make sure that the array will come back with the all data and not be empty
    //this method waitForLoadState is only for wait till something to be made
    // networkidle is function making sure that all network calls/requests are made 

    //await page.waitForLoadState('networkidle');
    //another way to wait for specific element to be showing up
    //that only work when you return single element
    //await cardTitles.waitFor();
    await cardTitles.first().waitFor();
     
    //To get all titles coming back from this locator
    const allTitles = await cardTitles.allTextContents();
    console.log(allTitles);

});