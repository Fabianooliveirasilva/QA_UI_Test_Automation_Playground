import { test, expect } from '@playwright/test';
import { tc, snap } from '../../utils/case';
import { open } from '../../utils/navigation';

test('TC-VTX-001 — find the welcome text despite markup and whitespace', tc({
  priority: 'P0', objective: 'Match rendered text, not raw DOM text',
  steps: 'Read the text of the blue panel', expected: '"Welcome UserName!"',
}), async ({ page }, info) => {
  await open(page, '/verifytext');
  await expect(page.locator('div.bg-primary')).toHaveText('Welcome UserName!');
  await snap(page, info);
});
