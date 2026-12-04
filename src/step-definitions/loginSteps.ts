import { expect } from '@playwright/test';
import { createBdd } from 'playwright-bdd';
import { LoginPage } from '../pages/LoginPage';

const { Given, When, Then } = createBdd();

Given('user navigates to SauceDemo login page', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.navigate();
});

When('user enters valid username and password', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const username = process.env.SAUCE_USERNAME;
  const password = process.env.SAUCE_PASSWORD;
  if (!username || !password) {
    throw new Error('Set SAUCE_USERNAME and SAUCE_PASSWORD in .env');
  }
  await loginPage.enterUsernameInInput(username);
  await loginPage.enterPasswordInInput(password);
});

When('user clicks on login button', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.clickOnLogin();
});

Then('user should see the products page', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await expect(loginPage.getProductsTitle()).toHaveText('Products');
});

When('user enters invalid username and password', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.enterUsernameInInput('invalid_user');
  await loginPage.enterPasswordInInput('invalid_password');
});

When('user enters locked out user credentials', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const password = process.env.SAUCE_PASSWORD;
  if (!password) {
    throw new Error('Set SAUCE_PASSWORD in .env');
  }
  await loginPage.enterUsernameInInput('locked_out_user');
  await loginPage.enterPasswordInInput(password);
});

Then('user should see an error message', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await expect(loginPage.getErrorMessage()).toBeVisible();
});

Then('user should see locked out error message', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await expect(loginPage.getErrorMessage()).toHaveText(
    'Epic sadface: Sorry, this user has been locked out.',
  );
});
