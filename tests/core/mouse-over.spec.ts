import { test, expect } from '@playwright/test';
import { tc, snap } from '../../utils/case';
import { open } from '../../utils/navigation';

test.beforeEach(async ({ page }) => { await open(page, '/mouseover'); });

// The link node is replaced on hover, so the locator is re-resolved on every click.
for (const [id, text, counter] of [
  ['TC-MOV-001', 'Click me', '#clickCount'],
  ['TC-MOV-002', 'Link Button', '#clickButtonCount'],
] as const) {
  test(`${id} — two clicks on "${text}" are counted`, tc({
    priority: 'P0', objective: 'Interact with an element replaced on mouse over',
    steps: 'Click the link twice', expected: 'Counter shows 2',
  }), async ({ page }, info) => {
    const link = page.getByText(text, { exact: true });
    await link.click();
    await link.click();
    await expect(page.locator(counter)).toHaveText('2');
    await snap(page, info);
  });
}
