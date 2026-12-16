import { test, expect } from '@playwright/test';
import { tc, snap } from '../../utils/case';
import { open } from '../../utils/navigation';
import { isCovered } from '../../utils/geometry';

test.beforeEach(async ({ page }) => { await open(page, '/overlapped'); });

test('TC-OVL-001 — scroll the covered field into the open and type', tc({
  priority: 'P0', objective: 'Enter text in an overlapped input', data: 'QA Engineer',
  steps: 'Scroll the Name field to the top of its container; type', expected: 'Field is uncovered and keeps the value',
}), async ({ page }, info) => {
  const name = page.getByPlaceholder('Name');
  expect(await isCovered(name)).toBe(true);
  await name.evaluate((el) => el.scrollIntoView({ block: 'start' }));
  expect(await isCovered(name)).toBe(false);
  await name.pressSequentially('QA Engineer');
  await expect(name).toHaveValue('QA Engineer');
  await snap(page, info);
});

test('TC-OVL-002 — typing while covered is discarded', tc({
  priority: 'P1', objective: 'Characterise the intentional wipe', data: 'QA Engineer',
  steps: 'Fill the field without scrolling', expected: 'Value is cleared by the page',
  notes: 'Intentional challenge behaviour. fill() does not perform a hit-target check.',
}), async ({ page }) => {
  const name = page.getByPlaceholder('Name');
  await name.fill('QA Engineer');
  await expect(name).toHaveValue('');
});
