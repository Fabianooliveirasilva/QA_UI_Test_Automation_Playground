import { test, expect } from '@playwright/test';
import { tc, snap } from '../../utils/case';
import { open } from '../../utils/navigation';

test('TC-NBS-001 — XPath needs the non-breaking space', tc({
  priority: 'P0', objective: 'Handle U+00A0 in text selectors', data: '"My Button" with U+0020 and U+00A0',
  steps: 'Count XPath matches with each space; click the match', expected: '0 matches with U+0020, 1 with U+00A0',
}), async ({ page }, info) => {
  await open(page, '/nbsp');
  await expect(page.locator("xpath=//button[text()='My Button']")).toHaveCount(0);
  const button = page.locator("xpath=//button[text()='My Button']");
  await expect(button).toHaveCount(1);
  await button.click();
  await snap(page, info);
});
