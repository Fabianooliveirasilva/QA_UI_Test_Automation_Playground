import { test, expect } from '@playwright/test';
import { tc, snap } from '../../utils/case';
import { open } from '../../utils/navigation';

test.beforeEach(async ({ page }) => { await open(page, '/cssselectors'); });

test('TC-CSS-001 — ID, class and attribute selectors', tc({
  priority: 'P1', objective: 'Basic selector types', steps: 'Locate by ID, class, data-testid and attribute', expected: 'Each selector matches its element',
}), async ({ page }) => {
  await expect(page.locator('#primary-btn')).toHaveText('Primary Button');
  await expect(page.locator('.css-btn')).toHaveCount(3);
  await expect(page.locator('.css-btn.highlight')).toHaveText('Third');
  await expect(page.getByTestId('username-input')).toHaveAttribute('placeholder', 'Username');
  await expect(page.locator('[data-status="active"]')).toHaveText('Active');
});

test('TC-CSS-002 — combinators and nth-child', tc({
  priority: 'P1', objective: 'Structural selectors', steps: 'Use >, +, ~ and :nth-child', expected: 'Expected element matched',
}), async ({ page }) => {
  await expect(page.locator('#combo-container > ul > li')).toHaveCount(3);
  await expect(page.locator('.first-para + p')).toHaveText('Second paragraph (adjacent sibling)');
  await expect(page.locator('.first-para ~ span')).toHaveText('Following span (general sibling)');
  await expect(page.locator('#selector-table tr:nth-child(3) td:nth-child(2)')).toHaveText('Row 3, Cell 2');
});

test('TC-CSS-003 — pierce three levels of shadow DOM', tc({
  priority: 'P1', objective: 'Reach nested shadow roots', steps: 'Locate the button and input of levels 1-3; fill inputs', expected: 'All reachable and editable',
}), async ({ page }, info) => {
  for (const level of [1, 2, 3]) {
    await expect(page.locator(`#shadow-btn-l${level}`)).toBeVisible();
    const input = page.getByPlaceholder(`Level ${level} Input`);
    await input.fill(`level ${level}`);
    await expect(input).toHaveValue(`level ${level}`);
  }
  await snap(page, info);
});

test('TC-CSS-004 — :visible filtering', tc({
  priority: 'P2', objective: "Filter with the :visible pseudo-class and know what Playwright's visibility rules include",
  steps: 'Filter the section buttons with :visible; check each one', expected: '4 of 6 visible: display:none and visibility:hidden are excluded; opacity:0, offscreen and zero-size parent are not',
  notes: "Playwright treats opacity:0 and off-screen elements as visible; a zero-size parent with overflow hidden does not shrink the child's box.",
}), async ({ page }) => {
  const buttons = page.locator('#visibility-section button');
  await expect(buttons).toHaveCount(6);
  await expect(page.locator('#visibility-section button:visible')).toHaveText([
    'I am visible', 'Hidden via zero-size parent', 'Hidden via opacity:0', 'Hidden via offscreen position',
  ]);
  await expect(buttons.filter({ visible: false })).toHaveCount(2);
  await expect(page.locator('#visible-btn')).toBeVisible();
  await expect(page.locator('#hidden-display')).toBeHidden();
  await expect(page.locator('#hidden-visibility')).toBeHidden();
  await expect(page.locator('#hidden-opacity')).toBeVisible();
  await expect(page.locator('#hidden-offscreen')).toBeVisible();
  await expect(page.locator('#hidden-offscreen')).not.toBeInViewport();
  await expect(page.locator('#hidden-overflow')).toBeVisible();
});
