import { test, expect, type FrameLocator, type Page } from '@playwright/test';
import { tc, snap } from '../../utils/case';
import { open } from '../../utils/navigation';

const outer = (page: Page): FrameLocator => page.frameLocator('#frame-outer');

async function pressAll(frame: FrameLocator): Promise<void> {
  const result = frame.locator('#result');
  for (const [button, expected] of [
    [frame.locator('[data-action="edit"]'), 'Edit'],
    [frame.getByRole('button', { name: 'Submit' }), 'Submit'],
    [frame.locator('[name="my-button"]'), 'Click me'],
    [frame.locator('.btn-class'), 'Primary'],
  ] as const) {
    await button.click();
    await expect(result).toHaveText(`Button pressed: ${expected}`);
  }
}

test.beforeEach(async ({ page }) => { await open(page, '/frames'); });

test('TC-FRM-001 — click all buttons in the outer frame', tc({
  priority: 'P0', objective: 'Work inside an iframe', steps: 'Click four buttons with four locator strategies', expected: 'Result text follows each click',
}), async ({ page }, info) => {
  await pressAll(outer(page));
  await snap(page, info);
});

test('TC-FRM-002 — click all buttons in the nested frame', tc({
  priority: 'P0', objective: 'Work inside a nested iframe', steps: 'Same four buttons in the inner frame', expected: 'Inner result updates',
}), async ({ page }, info) => {
  await pressAll(outer(page).frameLocator('#frame-inner'));
  await snap(page, info);
});
