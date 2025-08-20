import { test, expect } from '@playwright/test';

test.afterEach('cleanup error page', async ({ page }) => {
  const errorpage = page.locator('#static-preview-panel').contentFrame().getByRole('heading', { name: '404' });
  if (await errorpage.isVisible()) {
    await page.locator('#static-preview-panel').contentFrame().getByRole('link', { name: 'Return Home' }).click();
  }
});

test.skip('test', async ({ page }) => {
  await page.goto('');
  await page.locator('#static-preview-panel').contentFrame().getByRole('navigation').getByRole('link', { name: 'Book Now' }).click();
  await page.locator('#static-preview-panel').contentFrame().locator('div').filter({ hasText: /^\$150 \/ nightSelect$/ }).getByRole('button').click();
  await page.locator('#static-preview-panel').contentFrame().getByRole('button', { name: 'Continue' }).click();
  await expect(page.locator('#static-preview-panel').contentFrame().getByRole('heading', { name: 'Book Your Stay' })).toBeVisible();
});

test.describe('failed test on error page', () => {
  test('test2', async ({ page }) => {
    await page.goto('');
  await page.locator('#static-preview-panel').contentFrame().getByRole('navigation').getByRole('link', { name: 'Amenities' }).click();
    await expect(page.locator('#static-preview-panel').contentFrame().getByRole('heading', { name: '999' })).toBeVisible();
  });
});