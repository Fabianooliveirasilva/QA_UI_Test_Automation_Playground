import { test, expect, type Page } from '@playwright/test';
import { tc, snap } from '../../utils/case';
import { open } from '../../utils/navigation';

/** Columns and rows are shuffled on every load, so resolve both by name. */
async function expectChromeCpuToMatchLabel(page: Page): Promise<string> {
  const table = page.getByRole('table', { name: 'Tasks' });
  const headers = await table.getByRole('columnheader').allTextContents();
  const cpu = headers.indexOf('CPU');
  expect(cpu).toBeGreaterThan(-1);
  const row = table.getByRole('row').filter({ has: page.getByRole('cell', { name: 'Chrome', exact: true }) });
  const value = (await row.getByRole('cell').nth(cpu).innerText()).trim();
  await expect(page.locator('p.bg-warning')).toHaveText(`Chrome CPU: ${value}`);
  return value;
}

test.beforeEach(async ({ page }) => { await open(page, '/dynamictable'); });

test('TC-DTB-001 — Chrome CPU cell matches the yellow label', tc({
  priority: 'P0', objective: 'Read a value from a table with changing layout',
  steps: 'Find the CPU column and the Chrome row; compare with the label', expected: 'Values are equal',
}), async ({ page }, info) => {
  await expectChromeCpuToMatchLabel(page);
  await snap(page, info);
});

test('TC-DTB-002 — values stay consistent across reloads', tc({
  priority: 'P1', objective: 'Repeat the comparison on shuffled layouts',
  steps: 'Compare; reload; 5 times', expected: 'Always equal',
}), async ({ page }) => {
  for (let i = 0; i < 5; i++) {
    await expectChromeCpuToMatchLabel(page);
    await page.reload();
  }
});
