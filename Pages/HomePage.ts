import type { Locator, Page } from '@playwright/test';
export class HomePage{
  readonly page: Page;
  readonly myAccountIcon: Locator;
  readonly laptopsAndNotebooksMenu: Locator;
  readonly showAllLaptopsAndNotebooks: Locator;
  readonly checkoutLink: Locator;
  readonly loginLink: Locator;
  

//constructor
    constructor(page: Page)
    {
        this.page = page;

        //locators
        
    // Header / top navigation
    this.myAccountIcon = page.locator('.fa-solid.fa-user');
    this.laptopsAndNotebooksMenu = page.getByRole('link', { name: 'Laptops & Notebooks', exact: true });
    this.showAllLaptopsAndNotebooks = page.getByRole('link', { name: 'Show All Laptops & Notebooks' });
    this.checkoutLink = page.getByRole('link', { name: ' Checkout' });

    // My Account dropdown links
    this.loginLink = page.getByRole('link', { name: 'Login' });


    //Methods or actions
    }

  async goto() {
    await this.page.goto('https://cloudberrystore.services/');
  }

  async openMyAccount() {
    await this.myAccountIcon.click();
  }

  async clickLogin() {
    await this.loginLink.click();
  }

  async openAllLaptopsAndNotebooks() {
    await this.laptopsAndNotebooksMenu.click();
    await this.showAllLaptopsAndNotebooks.click();
  }

  async goToCheckout() {
    await this.checkoutLink.click();
  }

}



