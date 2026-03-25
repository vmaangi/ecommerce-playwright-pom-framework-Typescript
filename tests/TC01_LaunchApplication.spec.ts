
import {test,expect} from '@playwright/test'; //importing test and expect from playwright
import { HomePage } from '../Pages/HomePage'; //importing HomePage class from Pages folder


test('@sanity @regression TC01_LaunchApplication', async ({page}) => 
    {
        const home = new HomePage(page); //creating an instance of the HomePage class
        await home.goto(); //navigating to the application URL
        await expect(page).toHaveTitle('Your store of fun'); //asserting that the page title is 'Your Store'


    });