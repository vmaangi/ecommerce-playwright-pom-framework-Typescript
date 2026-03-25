import {test,expect} from '@playwright/test'; //importing test and expect from playwright
import { HomePage } from '../Pages/HomePage'; //importing HomePage class from Pages folder
import {LoginPage} from '../Pages/LoginPage'; //importing LoginPage class from Pages folder
import { AccountPage } from '../Pages/AccountPage'; //importing AccountPage class from Pages folder
import testData from '../Utils/CloudBerryStoreTestData.json' //importing test data from json file
type UserRow = { username: string; password: string;
};

const users = (testData.Sheet1 as UserRow[]); //storing the users array from json file in a variable



// Json -> string -> js object (same as your original)


for (const data of users) {
  test(`@sanity @datadriven @regression TC02_Login - ${data.username}`, async ({ page }) => {
    const home = new HomePage(page);
    const login = new LoginPage(page);
    const account = new AccountPage(page);

    await home.goto();
    await home.openMyAccount();
    await home.clickLogin();

    await login.login(data.username, data.password);

    await expect(account.myAccountHeading).toBeVisible();
  });
}