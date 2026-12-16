import { test, expect } from '@playwright/test';
import { tc, snap } from '../../utils/case';
import { open } from '../../utils/navigation';

test.beforeEach(async ({ page }) => { await open(page, '/shadowdom'); });

test('TC-SHD-001 — generated GUID is shown', tc({
  priority: 'P0', objective: 'Interact inside a shadow root', steps: 'Click generate', expected: 'Input holds a GUID',
}), async ({ page }, info) => {
  await page.locator('#buttonGenerate').click();
  await expect(page.locator('#editField')).toHaveValue(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/);
  await snap(page, info);
});

test('TC-SHD-002 — copy puts the GUID on the clipboard', tc({
  priority: 'P1', objective: 'Verify clipboard content', steps: 'Generate; copy; read clipboard', expected: 'Clipboard equals the input value', bug: 'BUG-005',
  notes: 'Skipped outside Chromium (no clipboard-read permission). On http:// the Clipboard API is undefined (insecure context).',
}), async ({ page, context, browserName }, info) => {
  test.skip(browserName !== 'chromium', 'clipboard-read permission is Chromium-only in Playwright');
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.locator('#buttonGenerate').click();
  const guid = await page.locator('#editField').inputValue();
  await page.locator('#buttonCopy').click();
  const secure = await page.evaluate(() => window.isSecureContext);
  await snap(page, info);
  expect(errors, `page errors (secure context: ${secure})`).toEqual([]);
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(guid);
});
