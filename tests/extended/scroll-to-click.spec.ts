import { test, expect } from '@playwright/test';
import { tc, snap } from '../../utils/case';
import { open } from '../../utils/navigation';

test.beforeEach(async ({ page }) => { await open(page, '/scrolltoclick'); });

for (const [id, n, what] of [
  ['TC-STC-001', 1, 'page scroll'],
  ['TC-STC-002', 2, 'container scroll'],
  ['TC-STC-003', 3, 'nested scroll'],
] as const) {
  test(`${id} — reach a button through ${what}`, tc({
    priority: 'P0', objective: `Scroll handling: ${what}`, steps: 'Click the target button', expected: 'Button turns green with "Clicked!"',
  }), async ({ page }) => {
    const button = page.locator(`#scrollTarget${n}`);
    await expect(button).not.toBeInViewport();
    await button.click();
    await expect(button).toHaveText('Clicked!');
    await expect(button).toHaveClass(/btn-success/);
  });
}

test('TC-STC-004 — reveal a button by hovering its row', tc({
  priority: 'P0', objective: 'Hover-revealed control', steps: 'Hover the row; click the button', expected: '"Clicked!"',
}), async ({ page }) => {
  const button = page.locator('#scrollTarget4');
  await expect(button).toBeHidden();
  await page.locator('#targetRow4').hover();
  await button.click();
  await expect(button).toHaveText('Clicked!');
});

test('TC-STC-005 — all four targets complete the challenge', tc({
  priority: 'P1', objective: 'End-to-end progress counter', steps: 'Click all four', expected: '"All buttons clicked!"',
}), async ({ page }, info) => {
  for (const n of [1, 2, 3]) await page.locator(`#scrollTarget${n}`).click();
  await page.locator('#targetRow4').hover();
  await page.locator('#scrollTarget4').click();
  await expect(page.locator('#progressText')).toHaveText('All buttons clicked!');
  await snap(page, info);
});
