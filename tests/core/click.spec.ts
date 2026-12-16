import { test, expect } from '@playwright/test';
import { tc, snap } from '../../utils/case';
import { open } from '../../utils/navigation';

test.beforeEach(async ({ page }) => { await open(page, '/click'); });

test('TC-CLK-001 — a physical mouse click turns the button green', tc({
  priority: 'P0', objective: 'Click a button that needs real pointer coordinates',
  steps: 'Click the button with the mouse', expected: 'Button gets class btn-success',
}), async ({ page, browserName }, info) => {
  test.skip(browserName === 'webkit', 'Automation limitation: headless WebKit reports screenX = 0, which the page rejects');
  const button = page.getByRole('button', { name: 'Button That Ignores DOM Click Event' });
  await button.click();
  await expect(button).toHaveClass(/btn-success/);
  await snap(page, info);
});

test('TC-CLK-002 — a DOM click event is ignored', tc({
  priority: 'P1', objective: 'Characterise the intentional filter on synthetic clicks',
  steps: 'Dispatch a DOM click event', expected: 'Button stays btn-primary',
  notes: 'Intentional challenge behaviour.',
}), async ({ page }) => {
  const button = page.locator('#badButton');
  await button.dispatchEvent('click');
  await expect(button).toHaveClass(/btn-primary/);
});
