import { test, expect } from '@playwright/test';

test.describe('ArrowPaint Basic Functionality', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should load the application', async ({ page }) => {
    await expect(page).toHaveTitle(/ArrowPaint/);
    await expect(page.locator('[role="toolbar"]')).toBeVisible();
    await expect(page.locator('svg')).toBeVisible();
  });

  test('should have all drawing tools', async ({ page }) => {
    await expect(page.getByRole('button', { name: /Select/ })).toBeVisible();
    await expect(page.getByRole('button', { name: /Rectangle/ })).toBeVisible();
    await expect(page.getByRole('button', { name: /Ellipse/ })).toBeVisible();
    await expect(page.getByRole('button', { name: /Diamond/ })).toBeVisible();
    await expect(page.getByRole('button', { name: /Arrow/ })).toBeVisible();
    await expect(page.getByRole('button', { name: /Text/ })).toBeVisible();
  });

  test('should switch tools when clicked', async ({ page }) => {
    await page.getByRole('button', { name: /Rectangle/ }).click();
    await expect(page.getByRole('button', { name: /Rectangle/ })).toHaveAttribute('aria-pressed', 'true');

    await page.getByRole('button', { name: /Ellipse/ }).click();
    await expect(page.getByRole('button', { name: /Ellipse/ })).toHaveAttribute('aria-pressed', 'true');
  });

  test('should draw a rectangle', async ({ page }) => {
    await page.getByRole('button', { name: /Rectangle/ }).click();

    const canvas = page.locator('svg');
    await canvas.click();
    await canvas.hover();
    await page.mouse.down();
    await page.mouse.move(200, 200);
    await page.mouse.up();

    await expect(page.locator('rect')).toBeVisible();
  });

  test('should draw a rectangle by dragging', async ({ page }) => {
    await page.getByRole('button', { name: /Rectangle/ }).click();

    const canvas = page.locator('svg');
    await canvas.click({ x: 100, y: 100 });
    await page.mouse.down();
    await page.mouse.move(300, 300);
    await page.mouse.up();

    const rect = page.locator('rect').first();
    await expect(rect).toBeVisible();
  });

  test('should select an element', async ({ page }) => {
    await page.getByRole('button', { name: /Rectangle/ }).click();

    const canvas = page.locator('svg');
    await canvas.click({ x: 100, y: 100 });
    await page.mouse.down();
    await page.mouse.move(200, 200);
    await page.mouse.up();

    await page.locator('rect').click();

    await expect(page.locator('rect').first()).toHaveAttribute('filter');
  });

  test('should drag an element', async ({ page }) => {
    await page.getByRole('button', { name: /Rectangle/ }).click();

    const canvas = page.locator('svg');
    await canvas.click({ x: 100, y: 100 });
    await page.mouse.down();
    await page.mouse.move(200, 200);
    await page.mouse.up();

    await page.locator('rect').click();
    await page.mouse.down();
    await page.mouse.move(150, 150);
    await page.mouse.up();
  });

  test('should have zoom indicator', async ({ page }) => {
    await expect(page.locator('text')).toContainText('Zoom:');
  });

  test('should zoom with mouse wheel', async ({ page }) => {
    const canvas = page.locator('svg');

    const initialZoom = page.locator('text');
    await expect(initialZoom).toContainText('Zoom: 100%');

    await canvas.hover();
    await page.mouse.wheel(0, -100);

    await expect(initialZoom).toContainText('Zoom:');
  });

  test('should undo an action', async ({ page }) => {
    await page.getByRole('button', { name: /Rectangle/ }).click();

    const canvas = page.locator('svg');
    await canvas.click({ x: 100, y: 100 });
    await page.mouse.down();
    await page.mouse.move(200, 200);
    await page.mouse.up();

    await expect(page.locator('rect')).toBeVisible();

    await page.getByRole('button', { name: /Undo/ }).click();

    await expect(page.locator('rect')).not.toBeVisible();
  });

  test('should clear canvas', async ({ page }) => {
    await page.getByRole('button', { name: /Rectangle/ }).click();

    const canvas = page.locator('svg');
    await canvas.click({ x: 100, y: 100 });
    await page.mouse.down();
    await page.mouse.move(200, 200);
    await page.mouse.up();

    await expect(page.locator('rect')).toBeVisible();

    await page.getByRole('button', { name: /Clear/ }).click();

    await expect(page.locator('rect')).not.toBeVisible();
  });

  test('should toggle theme', async ({ page }) => {
    const themeButton = page.getByRole('button', { name: /theme/ });
    await expect(themeButton).toBeVisible();

    await themeButton.click();

    const canvas = page.locator('svg');
    await expect(canvas).toHaveCSS('background-color', /rgb|#[0-9a-f]/);
  });
});
