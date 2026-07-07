import { test, expect } from '@playwright/test';

test('мой первый тест', async ({ page }) => {
  await page.goto('https://practice.expandtesting.com/form-validation');

  await page.getByLabel('Contact Name').fill('Данил');
  await page.getByLabel('Contact number').fill('099-4918616');
  await page.locator('input[type="date"]').fill('2002-11-26');

  const paymentMethod = page.getByLabel('Payment Method');

  await paymentMethod.selectOption('cashondelivery');
  await expect(paymentMethod).toHaveValue('cashondelivery');

  await page.getByRole('button', { name: 'Register' }).click();

});
