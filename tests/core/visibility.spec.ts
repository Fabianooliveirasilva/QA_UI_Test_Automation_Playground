import { test, expect } from '@playwright/test';
import { tc, snap } from '../../utils/case';
import { open } from '../../utils/navigation';
import { isCovered } from '../../utils/geometry';

const NAMES = ['Hide', 'Removed', 'Zero Width', 'Overlapped', 'Opacity 0', 'Visibility Hidden', 'Display None', 'Offscreen'];

test.beforeEach(async ({ page }) => { await open(page, '/visibility'); });

test('TC-VIS-001 — all eight buttons start visible', tc({
  priority: 'P1', objective: 'Baseline before hiding', steps: 'Open the page', expected: 'Eight visible buttons',
}), async ({ page }) => {
  for (const name of NAMES) await expect(page.getByRole('button', { name, exact: true })).toBeVisible();
});

test('TC-VIS-002 — each hiding technique is detected after Hide', tc({
  priority: 'P0', objective: 'Distinguish seven ways of hiding an element', steps: 'Click Hide; check each button',
  expected: 'Removed: gone; Zero Width: width 0; Overlapped: covered; Opacity 0; visibility/display hidden; Offscreen: outside viewport',
}), async ({ page }, info) => {
  await page.locator('#hideButton').click();
  await expect(page.locator('#removedButton')).toHaveCount(0);
  await expect.poll(async () => (await page.locator('#zeroWidthButton').boundingBox())?.width ?? 0).toBe(0);
  expect(await isCovered(page.locator('#overlappedButton'))).toBe(true);
  await expect(page.locator('#transparentButton')).toHaveCSS('opacity', '0');
  await expect(page.locator('#invisibleButton')).toBeHidden();
  await expect(page.locator('#notdisplayedButton')).toBeHidden();
  await expect(page.locator('#offscreenButton')).not.toBeInViewport();
  await expect(page.locator('#hideButton')).toBeVisible();
  await snap(page, info);
});
