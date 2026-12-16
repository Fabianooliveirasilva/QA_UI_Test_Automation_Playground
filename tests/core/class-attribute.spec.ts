import { test, expect } from '@playwright/test';
import { tc, snap } from '../../utils/case';
import { open } from '../../utils/navigation';

test.beforeEach(async ({ page }) => { await open(page, '/classattr'); });

test('TC-CLS-001 — click the primary button and accept the alert', tc({
  priority: 'P0', objective: 'Identify a button by one class among several',
  steps: 'Click button.btn-primary; read the alert; accept it', expected: 'Alert "Primary button pressed"',
}), async ({ page }, info) => {
  const dialog = page.waitForEvent('dialog');
  const click = page.locator('button.btn-primary').click();
  const alert = await dialog;
  expect(alert.message()).toBe('Primary button pressed');
  await alert.accept();
  await click;
  await snap(page, info);
});

test('TC-CLS-002 — other buttons do not raise an alert', tc({
  priority: 'P2', objective: 'Negative check for the non-primary buttons',
  steps: 'Click the warning and success buttons', expected: 'No dialog appears',
}), async ({ page }) => {
  const messages: string[] = [];
  page.on('dialog', (d) => { messages.push(d.message()); void d.dismiss(); });
  await page.locator('button.btn-warning').click();
  await page.locator('button.btn-success').click();
  expect(messages).toEqual([]);
});
