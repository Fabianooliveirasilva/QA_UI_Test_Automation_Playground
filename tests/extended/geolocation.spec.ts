import { test, expect } from '@playwright/test';
import { tc, snap } from '../../utils/case';
import { open } from '../../utils/navigation';

test.describe('granted', () => {
  test.use({ permissions: ['geolocation'], geolocation: { latitude: 48.858844, longitude: 2.294351 } });

  test('TC-GEO-001 — coordinates are displayed when permission is granted', tc({
    priority: 'P0', objective: 'Handle the geolocation permission', data: '48.858844, 2.294351 (emulated)', bug: 'BUG-005',
    steps: 'Click Request Location', expected: '"48.858844, 2.294351"',
  }), async ({ page }, info) => {
    await open(page, '/geolocation');
    await page.getByRole('button', { name: 'Request Location' }).click();
    await expect(page.locator('#location')).not.toHaveText(/Requesting|Not requested/);
    await snap(page, info);
    await expect(page.locator('#location')).toHaveText('48.858844, 2.294351');
  });
});

test('TC-GEO-002 — "unavailable" when permission is refused', tc({
  priority: 'P1', objective: 'Handle refusal', steps: 'Make the API report PERMISSION_DENIED; click Request Location', expected: '"unavailable"',
  notes: 'Refusal is simulated by stubbing getCurrentPosition: browsers differ in how an unanswered prompt behaves.',
}), async ({ page }) => {
  await page.addInitScript(() => {
    navigator.geolocation.getCurrentPosition = (_ok, fail) => fail?.({ code: 1, message: 'denied' } as GeolocationPositionError);
  });
  await open(page, '/geolocation');
  await page.getByRole('button', { name: 'Request Location' }).click();
  await expect(page.locator('#location')).toHaveText('unavailable');
});
