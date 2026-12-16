import { test, expect } from '@playwright/test';
import { tc, snap } from '../../utils/case';
import { open } from '../../utils/navigation';

test('TC-DIS-001 — type as soon as the field is enabled', tc({
  priority: 'P0', objective: 'Wait for an element to become enabled',
  steps: 'Click the enable button; fill the field; Tab', expected: 'Status "Value changed to: hello"',
}), async ({ page }, info) => {
  await open(page, '/disabledinput');
  const field = page.getByPlaceholder('Change me...');
  await page.locator('#enableButton').click();
  await expect(field).toBeDisabled();
  await field.fill('hello'); // auto-waits for the 5 s delay
  await field.press('Tab');
  await expect(page.locator('#opstatus')).toHaveText('Value changed to: hello');
  await snap(page, info);
});
