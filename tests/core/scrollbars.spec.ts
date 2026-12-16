import { test, expect } from '@playwright/test';
import { tc, snap } from '../../utils/case';
import { open } from '../../utils/navigation';

test('TC-SCR-001 — scroll the container and click the hidden button', tc({
  priority: 'P0', objective: 'Reach a button outside a scrollable area',
  steps: 'Verify it is out of view; scroll into view; click', expected: 'Button enters the view and receives the click',
}), async ({ page }, info) => {
  await open(page, '/scrollbars');
  const button = page.getByRole('button', { name: 'Hiding Button' });
  await expect(button).not.toBeInViewport();
  await button.scrollIntoViewIfNeeded();
  await expect(button).toBeInViewport();
  await button.click();
  await expect(button).toBeFocused();
  await snap(page, info);
});
