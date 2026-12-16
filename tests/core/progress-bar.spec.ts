import { test, expect } from '@playwright/test';
import { tc, snap, observe } from '../../utils/case';
import { open } from '../../utils/navigation';

test.beforeEach(async ({ page }) => { await open(page, '/progressbar'); });

test('TC-PRG-001 — stop the progress bar at 75%', tc({
  priority: 'P0', objective: 'React to a value changing at random speed',
  steps: 'Click Start; poll each frame until 75%; click Stop', expected: 'Stopped at 75% or slightly above',
  notes: 'Speed is random (0-499 ms per step); the overshoot is recorded, not asserted as zero.',
}), async ({ page }, info) => {
  test.setTimeout(60_000); // worst case: 50 steps at 499 ms
  await page.getByRole('button', { name: 'Start' }).click();
  await page.waitForFunction(
    () => Number(document.getElementById('progressBar')?.getAttribute('aria-valuenow')) >= 75,
    undefined, { polling: 'raf', timeout: 45_000 },
  );
  await page.getByRole('button', { name: 'Stop' }).click();
  const value = Number(await page.getByRole('progressbar').getAttribute('aria-valuenow'));
  observe(info, `Stopped at ${value}% (difference ${value - 75})`);
  expect(value).toBeGreaterThanOrEqual(75);
  await expect(page.locator('#result')).toContainText(`Result: ${value - 75},`);
  await snap(page, info);
});

test('TC-PRG-002 — Stop freezes the value', tc({
  priority: 'P1', objective: 'No further progress after Stop',
  steps: 'Start; wait for movement; Stop; observe for 1.5 s', expected: 'Value does not change',
}), async ({ page }) => {
  const bar = page.getByRole('progressbar');
  await page.locator('#startButton').click();
  await expect(bar).not.toHaveAttribute('aria-valuenow', '25');
  await page.locator('#stopButton').click();
  const stopped = await bar.getAttribute('aria-valuenow');
  // Fixed wait on purpose: we are asserting that nothing happens.
  await page.waitForTimeout(1500);
  await expect(bar).toHaveAttribute('aria-valuenow', stopped!);
});

test('TC-PRG-003 — initial state', tc({
  priority: 'P2', objective: 'Default values before interaction',
  steps: 'Open the page', expected: '25% and "Result: n/a"',
}), async ({ page }) => {
  await expect(page.getByRole('progressbar')).toHaveText('25%');
  await expect(page.locator('#result')).toHaveText('Result: n/a');
});
