import { test, expect, type Locator, type Page } from '@playwright/test';
import { tc, snap } from '../../utils/case';
import { open } from '../../utils/navigation';

interface Kind {
  id: string;
  value: string;
  act: (target: Locator, page: Page) => Promise<unknown>;
  status: string;
}

const kinds: Kind[] = [
  { id: 'TC-AWT-001', value: 'button', act: (t) => t.click(), status: 'Target clicked.' },
  { id: 'TC-AWT-002', value: 'input', act: async (t) => { await t.fill('hello'); await t.press('Tab'); }, status: 'Text: hello' },
  { id: 'TC-AWT-003', value: 'textarea', act: async (t) => { await t.fill('hello'); await t.press('Tab'); }, status: 'Text: hello' },
  { id: 'TC-AWT-004', value: 'select', act: (t) => t.selectOption('Item 2'), status: 'Selected: Item 2' },
  { id: 'TC-AWT-005', value: 'label', act: (t) => t.click(), status: 'Target clicked.' },
];

for (const { id, value, act, status } of kinds) {
  test(`${id} — auto-wait on a temporarily non-actionable ${value}`, tc({
    priority: 'P1', objective: 'Rely on actionability checks instead of sleeps', data: 'all five properties unchecked, 3 s',
    steps: 'Choose type; uncheck all settings; Apply 3s; interact', expected: `Status "${status}"`,
  }), async ({ page }, info) => {
    await open(page, '/autowait');
    await page.locator('#element-type').selectOption(value);
    for (const box of await page.getByRole('checkbox').all()) await box.uncheck();
    await page.getByRole('button', { name: 'Apply 3s' }).click();
    await expect(page.locator('#opstatus')).toContainText('applied for 3 seconds');
    await act(page.locator('#target'), page);
    await expect(page.locator('#opstatus')).toHaveText(status);
    await snap(page, info);
  });
}
