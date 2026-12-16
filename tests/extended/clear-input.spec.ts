import { test, expect } from '@playwright/test';
import { tc, snap } from '../../utils/case';
import { open } from '../../utils/navigation';

test.beforeEach(async ({ page }) => { await open(page, '/clearinput'); });

test('TC-CLR-001 — clear() empties all nine fields', tc({
  priority: 'P0', objective: 'Clear different input types', steps: 'Clear every field', expected: '"All fields are cleared!"',
}), async ({ page }, info) => {
  await expect(page.locator('#opstatus')).toHaveText('Non-empty fields remaining: 9');
  const fields = await page.locator('.clear-target').all();
  expect(fields).toHaveLength(9);
  for (const field of fields) await field.clear();
  await expect(page.locator('#opstatus')).toHaveText('All fields are cleared!');
  await snap(page, info);
});

test('TC-CLR-002 — keyboard select-all and delete empties a field', tc({
  priority: 'P2', objective: 'Clear with the keyboard', steps: 'Focus; Ctrl+A; Delete', expected: 'Empty field, 8 remaining',
}), async ({ page }) => {
  const field = page.getByLabel('Input (type=text)');
  await field.press('ControlOrMeta+a');
  await field.press('Delete');
  await expect(field).toHaveValue('');
  await expect(page.locator('#opstatus')).toHaveText('Non-empty fields remaining: 8');
});

test('TC-CLR-003 — editable region has an accessible name', tc({
  priority: 'P3', objective: 'Each form control is programmatically labelled (WCAG 4.1.2)', bug: 'BUG-002',
  steps: 'Read the accessible name of the contenteditable div', expected: '"Content Editable Div"',
}), async ({ page }, info) => {
  await snap(page, info);
  await expect(page.locator('#clearContentEditable')).toHaveAccessibleName('Content Editable Div');
});
