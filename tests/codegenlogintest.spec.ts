import { test, expect } from '@playwright/test';

/*
   TO DEBUG TEST USING PLAY WRIGHT INSPECTOR USE BELOW CAMMAND
   npx playwright test codegenlogintest.spec.ts --headed --debug
*/

test('test', async ({ page }) => {
  await page.goto('https://www.demoblaze.com/index.html');
  await expect(page.getByRole('link', { name: 'PRODUCT STORE' })).toBeVisible();
  await page.getByRole('link', { name: 'Log in' }).click();
  await page.locator('#loginusername').fill('pavanol');
  await page.locator('#loginpassword').fill('test@123');
  await page.getByRole('button', { name: 'Log in' }).click();
  await expect(page.getByRole('link', { name: 'Welcome pavanol' })).toBeVisible();
  await page.getByRole('link', { name: 'Log out' }).click();
});