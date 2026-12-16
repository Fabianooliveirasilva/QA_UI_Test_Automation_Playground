import { test, expect } from '@playwright/test';
import { tc, observe } from '../../utils/case';
import { open } from '../../utils/navigation';

test('TC-NAV-001 — every challenge linked on Home loads', tc({
  priority: 'P1', objective: 'Availability of all challenges', steps: 'Collect challenge links; request each', expected: '29 links, each HTTP 200 with a title',
}), async ({ page, request }, info) => {
  test.slow(); // one of the pages is deliberately slow
  await open(page, '/');
  const hrefs = await page.locator('section a[href^="/"]').evaluateAll((links) =>
    [...new Set(links.map((a) => a.getAttribute('href')!))].filter((h) => !['/', '/home', '/resources'].includes(h)));
  observe(info, `${hrefs.length} challenge links`);
  expect(hrefs).toHaveLength(29);
  for (const href of hrefs) {
    const response = await request.get(href);
    expect.soft(response.status(), href).toBe(200);
    expect.soft(await response.text(), href).toContain('<h3>');
  }
});

test('TC-NAV-003 — Resources page is reachable from the navigation bar', tc({
  priority: 'P3', objective: 'Secondary navigation', steps: 'Open Home; click Resources', expected: 'Resources page with its heading',
}), async ({ page }) => {
  await open(page, '/');
  await page.getByRole('link', { name: 'Resources' }).click();
  await expect(page).toHaveURL(/\/resources$/);
  await expect(page.getByRole('heading', { level: 3 }).first()).toBeVisible();
});

test('TC-NAV-002 — unknown route returns 404', tc({
  priority: 'P3', objective: 'Error handling for a missing page', steps: 'Request /doesnotexist', expected: 'HTTP 404',
}), async ({ request }) => {
  expect((await request.get('/doesnotexist')).status()).toBe(404);
});
