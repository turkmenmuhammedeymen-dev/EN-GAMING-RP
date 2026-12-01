const { test, expect } = require('@playwright/test');

test('world boots and loads the licensed executive sedan model', async ({ page }) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('/');
  await expect(page.locator('#loading')).toBeHidden({ timeout: 30000 });
  await expect.poll(async () => page.locator('#status').innerText(), { timeout: 60000 })
    .toContain('Executive Sedan 3D modeli yüklendi');
  const canvas = page.locator('#renderCanvas');
  await expect(canvas).toBeVisible();
  const size = await canvas.evaluate(el => ({ width: el.width, height: el.height }));
  expect(size.width).toBeGreaterThan(100);
  expect(size.height).toBeGreaterThan(100);
  expect(errors).toEqual([]);
});
