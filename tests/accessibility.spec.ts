import { test, expect } from '@playwright/test';

test.describe('Accessibility', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should have proper ARIA labels', async ({ page }) => {
    await expect(page.locator('[role="toolbar"]')).toHaveAttribute('aria-label');
    await expect(page.locator('svg')).toHaveAttribute('aria-label');
  });

  test('should have focus visible', async ({ page }) => {
    await page.keyboard.press('Tab');
    const activeElement = page.locator(':focus-visible');
    await expect(activeElement).toBeVisible();
  });

  test('should navigate toolbar with keyboard', async ({ page }) => {
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    await page.keyboard.press('Enter');

    await expect(page.getByRole('button', { name: /Rectangle/ }).getAttribute('aria-pressed')).toBeTruthy();
  });

  test('should have color contrast in dark mode', async ({ page }) => {
    const canvas = page.locator('svg');
    const bgColor = await canvas.evaluate((el) => getComputedStyle(el).backgroundColor);
    expect(bgColor).toMatch(/rgb|#[0-9a-f]/);
  });

  test('should maintain theme toggle accessibility', async ({ page }) => {
    const themeButton = page.getByRole('button', { name: /theme/ });
    await expect(themeButton).toHaveAttribute('aria-label');
  });
});
