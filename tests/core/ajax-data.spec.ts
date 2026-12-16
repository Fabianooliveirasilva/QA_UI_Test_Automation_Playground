import { test, expect } from '@playwright/test';
import { tc, snap } from '../../utils/case';
import { open } from '../../utils/navigation';

const LABEL = 'Data loaded with AJAX get request.';
const WAIT = { timeout: 25_000 }; // the endpoint answers after about 15 s

test.describe(() => {
  test.slow();
  test.beforeEach(async ({ page }) => { await open(page, '/ajax'); });

  test('TC-AJAX-001 — label appears after the AJAX response and can be clicked', tc({
    priority: 'P0', objective: 'Synchronise with an asynchronous request',
    steps: 'Click the trigger button; wait for the label; click it', expected: `Label "${LABEL}"`,
  }), async ({ page }, info) => {
    await page.getByRole('button', { name: 'Button Triggering AJAX Request' }).click();
    const label = page.getByText(LABEL);
    await expect(label).toBeVisible(WAIT);
    await label.click();
    await snap(page, info);
  });

  test('TC-AJAX-002 — spinner is visible only while the request is pending', tc({
    priority: 'P1', objective: 'Loading indicator reflects the request state',
    steps: 'Check spinner before click, during and after the response', expected: 'Hidden, visible, hidden',
  }), async ({ page }) => {
    const spinner = page.locator('#spinner');
    await expect(spinner).toBeHidden();
    await page.locator('#ajaxButton').click();
    await expect(spinner).toBeVisible();
    await expect(page.getByText(LABEL)).toBeVisible(WAIT);
    await expect(spinner).toBeHidden();
  });

  test('TC-AJAX-003 — two clicks produce two labels', tc({
    priority: 'P2', objective: 'Characterise repeated triggering',
    steps: 'Click the button twice; wait', expected: 'One label per request',
  }), async ({ page }) => {
    await page.locator('#ajaxButton').click();
    await page.locator('#ajaxButton').click();
    await expect(page.getByText(LABEL)).toHaveCount(2, { timeout: 40_000 });
  });
});
