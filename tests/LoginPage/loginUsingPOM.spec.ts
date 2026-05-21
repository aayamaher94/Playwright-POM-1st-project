import { test } from "@playwright/test";
import { POManager } from "../Pages/POManager";
import jsonData from "../../testData/TestUsers.json";
//***************Variables********************

let poManager: POManager;
 //json format -> string -> ts object
 const parcedJsonData = JSON.parse(JSON.stringify(jsonData)); //json string to ts object


//****************Hooks*********************** 
test.beforeAll('This action runs before All Tests',async () => {
console.log("This action runs before All Tests");
console.log("Test Data: " + parcedJsonData.username + " | " + parcedJsonData.password + " | " + parcedJsonData.invalidPassword);

})

test.beforeEach('This action runs before Each Test',async ({page}, testInfo) => {
    poManager = new POManager(page);
   
     await poManager.getLoginPage().goto();
    console.log("Test Started: " + testInfo.title);

})
test.afterAll('This action runs after All Tests',async () => {
console.log("This action runs after All Tests");

})

test.afterEach('This action runs after Each Test',async ({page}, testInfo) => {
    console.log("Test Ended: " + testInfo.title);

})
test.describe('Login Tests', () => {
    test('Login with valid credentials', async ({page}) => {
        await poManager.getLoginPage().login(parcedJsonData.username, parcedJsonData.password);
        await poManager.getHomePage().assertProfileIcon();

    });
    test('Login with invalid credentials', async ({page}) => {
        await poManager.getLoginPage().login(parcedJsonData.username, parcedJsonData.invalidPassword);
        await poManager.getLoginPage().assertInvalidMessage();
    });
});