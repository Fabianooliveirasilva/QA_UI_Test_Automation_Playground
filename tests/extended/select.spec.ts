import { test, expect } from '@playwright/test';
import { tc, snap } from '../../utils/case';
import { open } from '../../utils/navigation';

test.beforeEach(async ({ page }) => { await open(page, '/select'); });

test('TC-SEL-001 — select by visible text', tc({
  priority: 'P0', objective: 'Single select by label', data: 'Python', steps: 'Select', expected: '"Selected: Python (value: py)"',
}), async ({ page }) => {
  await page.getByLabel('Programming Language').selectOption({ label: 'Python' });
  await expect(page.locator('#statusLanguage')).toHaveText('Selected: Python (value: py)');
});

test('TC-SEL-002 — select by value', tc({
  priority: 'P0', objective: 'Single select by value', data: 'v2.1', steps: 'Select', expected: '"Release 2.1"',
}), async ({ page }) => {
  await page.getByLabel('Product Version').selectOption({ value: 'v2.1' });
  await expect(page.locator('#statusProduct')).toHaveText('Selected: Release 2.1 (value: v2.1)');
});

test('TC-SEL-003 — option containing a non-breaking space', tc({
  priority: 'P1', objective: 'Select by label with U+00A0', data: 'New\\u00a0York', steps: 'Select', expected: 'value nyc',
}), async ({ page }) => {
  const city = page.getByLabel('City');
  await city.selectOption({ label: 'New York' });
  await expect(city).toHaveValue('nyc');
});

test('TC-SEL-004 — select by pattern', tc({
  priority: 'P2', objective: 'Regex-based selection', data: '/3\\.0$/', steps: 'Find the matching option; select its value', expected: 'value v3.0, not the beta',
}), async ({ page }) => {
  const version = page.getByLabel('Product Version');
  const option = version.locator('option').filter({ hasText: /3\.0$/ });
  await expect(option).toHaveCount(1);
  await version.selectOption((await option.getAttribute('value'))!);
  await expect(version).toHaveValue('v3.0');
});

test('TC-SEL-005 — add and remove multi-select values', tc({
  priority: 'P1', objective: 'Multi-select', data: 'Red, Blue; pre-selected fruits', steps: 'Select two colours; change the fruit selection; clear the colours', expected: 'Status labels and overall status follow every change'
}), async ({ page }, info) => {
  await page.getByLabel('Colors').selectOption(['red', 'blue']);
  await expect(page.locator('#statusColors')).toHaveText('Selected: Red, Blue');
  await expect(page.locator('#statusFruits')).toHaveText('Selected: Apple, Cherry, Grape');
  await page.getByLabel('Fruits').selectOption(['apple', 'fig']);
  await expect(page.locator('#statusFruits')).toHaveText('Selected: Apple, Fig');
  await expect(page.locator('#opstatus')).toContainText('selectColors: Red, Blue');
  await snap(page, info);
  await page.getByLabel('Colors').selectOption([]);
  await expect(page.locator('#statusColors')).toHaveText('Selected: none');
  await expect(page.locator('#opstatus')).not.toContainText('selectColors');
});
