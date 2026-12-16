import { test, expect } from '@playwright/test';
import { tc, snap } from '../../utils/case';
import { open } from '../../utils/navigation';
import { isCovered } from '../../utils/geometry';

test.beforeEach(async ({ page }) => { await open(page, '/hiddenlayers'); });

test('TC-HID-001 — green button cannot be hit twice', tc({
  priority: 'P0', objective: 'A covering layer must block a second click on the green button',
  steps: 'Click green; try to click green again', expected: 'Second click is intercepted by the blue button layer',
}), async ({ page }, info) => {
  const green = page.locator('#greenButton');
  await green.click();
  await expect(page.locator('#blueButton')).toBeVisible();
  expect(await isCovered(green)).toBe(true);
  await expect(page.getByText('User can not click green button')).toHaveCount(0);
  await snap(page, info);
});

test('TC-HID-002 — synthetic click on the covered button shows the app warning', tc({
  priority: 'P2', objective: 'Characterise what happens when a tool bypasses the overlay',
  steps: 'Click green; dispatch a DOM click on green', expected: 'Warning "User can not click green button..." appears',
  notes: 'Intentional challenge behaviour, not a defect.',
}), async ({ page }) => {
  await page.locator('#greenButton').click();
  await page.locator('#greenButton').dispatchEvent('click');
  await expect(page.getByText('User can not click green button in the current application state!')).toBeVisible();
});
