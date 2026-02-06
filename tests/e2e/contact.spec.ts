import { test, expect } from '@playwright/test';

test.describe('Contact', () => {
  test('contact page has form', async ({ page }) => {
    await page.goto('/contact');
    await expect(page.locator('h1')).toContainText('Contact');
    await expect(page.locator('input[name="name"]')).toBeVisible();
    await expect(page.locator('input[name="email"]')).toBeVisible();
    await expect(page.locator('textarea[name="message"]')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Send' })).toBeVisible();
  });

  test('form submit shows message (may succeed or show validation/rate limit)', async ({ page }) => {
    await page.goto('/contact');
    await page.locator('input[name="name"]').fill('E2E Test');
    await page.locator('input[name="email"]').fill('e2e@example.com');
    await page.locator('textarea[name="message"]').fill('Hello from E2E');
    await page.getByRole('button', { name: 'Send' }).click();
    await expect(page.locator('#contact-status')).toBeVisible({ timeout: 5000 });
  });
});
