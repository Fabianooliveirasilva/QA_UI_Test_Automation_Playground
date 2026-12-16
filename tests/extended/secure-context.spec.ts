import { test, expect } from '@playwright/test';
import { tc, snap } from '../../utils/case';
import { open } from '../../utils/navigation';

// Root-cause control for BUG-005: same pages, with the http origin treated as secure.
test.use({ channel: 'chromium', launchOptions: { args: ['--unsafely-treat-insecure-origin-as-secure=http://uitestingplayground.com'] } });
test.skip(({ browserName }) => browserName !== 'chromium', 'Chromium-only launch flag');

const NOTE = 'Diagnostic control: does not reflect what a real visitor gets.';

test('TC-GEO-003 — geolocation logic works in a secure context', tc({
  priority: 'P2', objective: 'Isolate the cause of BUG-005', steps: 'Grant permission; click Request Location', expected: '"48.858844, 2.294351"', notes: NOTE,
}), async ({ page, context }, info) => {
  await context.grantPermissions(['geolocation']);
  await context.setGeolocation({ latitude: 48.858844, longitude: 2.294351 });
  await open(page, '/geolocation');
  await page.getByRole('button', { name: 'Request Location' }).click();
  await expect(page.locator('#location')).toHaveText('48.858844, 2.294351');
  await snap(page, info);
});

test('TC-SHD-003 — clipboard copy works in a secure context', tc({
  priority: 'P2', objective: 'Isolate the cause of BUG-005', steps: 'Generate; copy; read clipboard', expected: 'Clipboard equals the input value', notes: NOTE,
}), async ({ page, context }, info) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await open(page, '/shadowdom');
  await page.locator('#buttonGenerate').click();
  const guid = await page.locator('#editField').inputValue();
  await page.locator('#buttonCopy').click();
  await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toBe(guid);
  await snap(page, info);
});
