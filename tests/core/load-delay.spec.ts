import { test, expect } from '@playwright/test';
import { tc, snap, observe } from '../../utils/case';
import { open } from '../../utils/navigation';

test('TC-LOAD-001 — wait for a slow page and click its button', tc({
  priority: 'P0', objective: 'Synchronise with a server-side load delay',
  steps: 'Open Home; click the Load Delay link; click the button', expected: 'Page loads and the button is clickable',
}), async ({ page }, info) => {
  await open(page, '/');
  const started = Date.now();
  await page.getByRole('link', { name: 'Load Delay' }).click();
  await page.getByRole('button', { name: 'Button Appearing After Delay' }).click();
  observe(info, `Page usable after ${((Date.now() - started) / 1000).toFixed(1)} s`);
  await expect(page).toHaveURL(/\/loaddelay$/);
  await snap(page, info);
});
