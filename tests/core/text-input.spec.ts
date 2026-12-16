import { test, expect } from '@playwright/test';
import { tc, snap } from '../../utils/case';
import { open } from '../../utils/navigation';

const ORIGINAL = "Button That Should Change it's Name Based on Input Value";

test.beforeEach(async ({ page }) => { await open(page, '/textinput'); });

test('TC-TXT-001 — button takes the typed name', tc({
  priority: 'P0', objective: 'Text entry must fire the events the app listens to',
  steps: 'Fill the field; click the button', expected: 'Button text equals the input', data: 'QA Automation',
}), async ({ page }, info) => {
  await page.getByLabel('Set New Button Name').fill('QA Automation');
  await page.locator('#updatingButton').click();
  await expect(page.locator('#updatingButton')).toHaveText('QA Automation');
  await snap(page, info);
});

test('TC-TXT-002 — empty input keeps the original name', tc({
  priority: 'P1', objective: 'Empty value validation',
  steps: 'Type a value, clear it, click the button', expected: 'Original button text is kept', data: 'empty string',
}), async ({ page }) => {
  const input = page.getByPlaceholder('MyButton');
  await input.fill('temp');
  await input.clear();
  await page.locator('#updatingButton').click();
  await expect(page.locator('#updatingButton')).toHaveText(ORIGINAL);
});

test('TC-TXT-003 — unusual values are applied as literal text, one after another', tc({
  priority: 'P2', objective: 'Unicode, markup characters, long text and repeated updates',
  steps: 'For each value: fill and click', expected: 'Button text equals each value literally',
  data: 'accents/emoji, <b>tags</b>, 300 characters',
}), async ({ page }) => {
  const button = page.locator('#updatingButton');
  for (const value of ['Ação ✓ 🚀', '<b>bold</b> & "quotes"', 'x'.repeat(300)]) {
    await page.locator('#newButtonName').fill(value);
    await button.click();
    await expect(button).toHaveText(value);
    await expect(button.locator('b')).toHaveCount(0);
  }
});
