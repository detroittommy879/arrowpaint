import { test, expect } from '@playwright/test';

test.describe('Internationalization', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should have language selector', async ({ page }) => {
    const languageSelector = page.locator('select[aria-label="Select language"]');
    await expect(languageSelector).toBeVisible();
    await expect(languageSelector).toHaveValue('en');
  });

  test('should switch to Spanish', async ({ page }) => {
    await page.locator('select').selectOption('es');

    await expect(page.getByRole('button', { name: /Seleccionar/ })).toBeVisible();
    await expect(page.getByRole('button', { name: /Rectángulo/ })).toBeVisible();
    await expect(page.getByRole('button', { name: /Deshacer/ })).toBeVisible();
  });

  test('should switch to French', async ({ page }) => {
    await page.locator('select').selectOption('fr');

    await expect(page.getByRole('button', { name: /Sélection/ })).toBeVisible();
    await expect(page.getByRole('button', { name: /Rectangle/ })).toBeVisible();
    await expect(page.getByRole('button', { name: /Annuler/ })).toBeVisible();
  });

  test('should switch to German', async ({ page }) => {
    await page.locator('select').selectOption('de');

    await expect(page.getByRole('button', { name: /Auswählen/ })).toBeVisible();
    await expect(page.getByRole('button', { name: /Rechteck/ })).toBeVisible();
    await expect(page.getByRole('button', { name: /Rückgängig/ })).toBeVisible();
  });

  test('should switch to Chinese', async ({ page }) => {
    await page.locator('select').selectOption('zh');

    await expect(page.getByRole('button', { name: /选择/ })).toBeVisible();
    await expect(page.getByRole('button', { name: /矩形/ })).toBeVisible();
    await expect(page.getByRole('button', { name: /撤销/ })).toBeVisible();
  });

  test('should persist language selection', async ({ page }) => {
    await page.locator('select').selectOption('es');

    await page.reload();

    await expect(page.locator('select')).toHaveValue('es');
    await expect(page.getByRole('button', { name: /Seleccionar/ })).toBeVisible();
  });
});
