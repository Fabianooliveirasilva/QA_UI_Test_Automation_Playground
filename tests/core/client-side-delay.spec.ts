import { test, expect } from '@playwright/test';
import { tc, snap } from '../../utils/case';
import { open } from '../../utils/navigation';

const LABEL = 'Data calculated on the client side.';

test('TC-CSD-001 — label appears after client-side processing', tc({
  priority: 'P0', objective: 'Synchronise with a 15 s JavaScript timer',
  steps: 'Click the trigger; wait for the label; click it', expected: `Label "${LABEL}"`,
}), async ({ page }, info) => {
  test.slow();
  await open(page, '/clientdelay');
  await page.getByRole('button', { name: 'Button Triggering Client Side Logic' }).click();
  await expect(page.locator('#spinner')).toBeVisible();
  const label = page.getByText(LABEL);
  await expect(label).toBeVisible({ timeout: 25_000 });
  await expect(page.locator('#spinner')).toBeHidden();
  await label.click();
  await snap(page, info);
});
