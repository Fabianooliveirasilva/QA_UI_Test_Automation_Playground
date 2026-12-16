import { test, expect } from '@playwright/test';
import { tc, snap } from '../../utils/case';
import { open } from '../../utils/navigation';

test.beforeEach(async ({ page }) => { await open(page, '/dynamicid'); });

test('TC-DYN-001 — click the button without relying on its ID', tc({
  priority: 'P0', objective: 'Locate and click a button whose ID is generated',
  steps: 'Open /dynamicid; locate by role and name; click', expected: 'Button is found and clickable',
}), async ({ page }, info) => {
  const button = page.getByRole('button', { name: 'Button with Dynamic ID' });
  await button.click();
  await expect(button).toBeFocused();
  await snap(page, info);
});

test('TC-DYN-002 — ID changes between page loads', tc({
  priority: 'P1', objective: 'Confirm the ID is not a stable locator',
  steps: 'Read the ID; reload; read it again', expected: 'The two IDs differ',
}), async ({ page }) => {
  const button = page.getByRole('button', { name: 'Button with Dynamic ID' });
  const first = await button.getAttribute('id');
  expect(first, 'button has an id').toBeTruthy();
  await page.reload();
  await expect(button).toHaveAttribute('id', /\S/);
  await expect(button).not.toHaveAttribute('id', first!);
});
