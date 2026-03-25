import { test, expect } from '@playwright/test';
import { HomePage } from '../Pages/HomePage';
import { LoginPage } from '../Pages/LoginPage';
import { CategoryPage } from '../Pages/CategoryPage';
import { ProductPage } from '../Pages/ProductPage';




test('@regressionTC05_AddToWishList', async ({ page }) => {
  const home = new HomePage(page);
  const login = new LoginPage(page);
  const category = new CategoryPage(page);
  const product = new ProductPage(page);

  await home.goto();
  await home.openMyAccount();
  await home.clickLogin();

  await login.login('sid@cloudberry.services', 'Test123');

  await home.openAllLaptopsAndNotebooks();
  await category.openProductByName('HP LP3065');

  await product.addToWishList();
  await product.expectSuccessContains('Success');
});