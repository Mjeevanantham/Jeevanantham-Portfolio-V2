import { test, expect } from '@playwright/test';

test.describe('Home', () => {
  test('has title and CTA links', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('h1')).toContainText('Jeevanantham');
    await expect(page.getByRole('link', { name: /get in touch/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /view projects/i })).toBeVisible();
  });

  test('navigation works', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: 'Blog' }).click();
    await expect(page).toHaveURL(/\/blog/);
    await expect(page.locator('h1')).toContainText('Blog');
  });
});
