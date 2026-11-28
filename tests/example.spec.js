// @ts-check
import { test, expect } from '@playwright/test';

test('Test no 1', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  console.log("Url launched successfully");
  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
  console.log("Title verified successfully");

  console.log("Test no 1 executed successfully");


});

test('Test no 2', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  console.log("Url launched successfully");
  // Click the get started link.
  await page.getByRole('link', { name: 'Get started' }).click();
  console.log("Get started link clicked successfully");
  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
  console.log("Installation heading visible successfully");
  console.log("Test no 2 executed successfully");
});
