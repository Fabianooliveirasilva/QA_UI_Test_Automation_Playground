import { test, expect } from '@playwright/test';
import { tc, snap } from '../../utils/case';
import { open } from '../../utils/navigation';

test('TC-ANI-001 — click the target only after the animation ends', tc({
  priority: 'P0', objective: 'Synchronise with a CSS animation',
  steps: 'Start Animation; wait for "Animation done"; click Moving Target', expected: "Reported class has no 'spin'",
}), async ({ page }, info) => {
  await open(page, '/animation');
  await page.getByRole('button', { name: 'Start Animation' }).click();
  await expect(page.locator('#opstatus')).toHaveText('Animation done', { timeout: 20_000 });
  await page.getByRole('button', { name: 'Moving Target' }).click();
  await expect(page.locator('#opstatus')).toHaveText("Moving Target clicked. It's class name is 'btn btn-primary'");
  await snap(page, info);
});
