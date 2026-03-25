import{ test, expect } from '@playwright/test';//importing test and expect from playwright
import { HomePage } from '../Pages/HomePage';//importing HomePage class from Pages folder
import { CategoryPage } from '../Pages/CategoryPage';//importing CategoryPage class from Pages folder
import { ProductPage } from '../Pages/ProductPage';//importing ProductPage class from Pages folder




test('@sanity @regressionTC03_AddToCart', async ({ page }) => {
  const home = new HomePage(page);
  const category = new CategoryPage(page);
  const product = new ProductPage(page);

  await home.goto();
  await home.openAllLaptopsAndNotebooks();

  await category.openProductByName('HP LP3065');

  const deliveryDate = ProductPage.buildISODatePlusDays(5);
  await product.setDeliveryDateISO(deliveryDate);

  await product.addToCart();
  await product.expectSuccessContains('Success');
});