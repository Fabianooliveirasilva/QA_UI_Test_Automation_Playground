import { test, expect, type Page } from '@playwright/test';
import { tc, snap } from '../../utils/case';
import { open } from '../../utils/navigation';

const PRE = 'Logged-out Sample App page.';
const status = (page: Page) => page.locator('#loginstatus');
const userField = (page: Page) => page.getByPlaceholder('User Name');
const passField = (page: Page) => page.getByPlaceholder('********');

async function login(page: Page, user: string, password: string): Promise<void> {
  await userField(page).fill(user);
  await passField(page).fill(password);
  await page.getByRole('button', { name: 'Log In' }).click();
}

test.beforeEach(async ({ page }) => { await open(page, '/sampleapp'); });

test('TC-APP-001 — valid login', tc({
  priority: 'P0', preconditions: PRE, objective: 'Login with valid credentials', data: 'user "qa.engineer", password "pwd"',
  steps: 'Fill both fields; click Log In', expected: 'Welcome message and Log Out button',
}), async ({ page }, info) => {
  await login(page, 'qa.engineer', 'pwd');
  await expect(status(page)).toHaveText('Welcome, qa.engineer!');
  await expect(page.getByRole('button', { name: 'Log Out' })).toBeVisible();
  await snap(page, info);
});

test('TC-APP-002 — logout clears the session', tc({
  priority: 'P0', preconditions: PRE, objective: 'Logout', data: 'user "qa", password "pwd"',
  steps: 'Log in; click Log Out', expected: '"User logged out." and empty fields',
}), async ({ page }) => {
  await login(page, 'qa', 'pwd');
  await page.getByRole('button', { name: 'Log Out' }).click();
  await expect(status(page)).toHaveText('User logged out.');
  await expect(userField(page)).toHaveValue('');
  await expect(passField(page)).toHaveValue('');
});

const rejected = [
  ['TC-APP-003', 'wrong password', 'qa', 'wrong', 'P1'],
  ['TC-APP-004', 'empty user name', '', 'pwd', 'P1'],
  ['TC-APP-005', 'both fields empty', '', '', 'P1'],
  ['TC-APP-006', 'password is case sensitive', 'qa', 'PWD', 'P2'],
] as const;

for (const [id, title, user, password, priority] of rejected) {
  test(`${id} — login rejected: ${title}`, tc({
    priority, preconditions: PRE, objective: `Reject ${title}`, data: `user "${user}", password "${password}"`,
    steps: 'Fill; click Log In', expected: '"Invalid username/password"; button stays Log In',
  }), async ({ page }) => {
    await login(page, user, password);
    await expect(status(page)).toHaveText('Invalid username/password');
    await expect(page.getByRole('button', { name: 'Log In' })).toBeVisible();
  });
}

test('TC-APP-007 — whitespace-only user name is accepted', tc({
  priority: 'P2', preconditions: PRE, objective: 'Characterise whitespace-only input', data: 'user "   ", password "pwd"',
  steps: 'Fill; click Log In', expected: 'Login succeeds (page only requires a non-empty name)',
  notes: 'Improvement suggestion (trim input). Not logged as a defect: it matches the stated rule.',
}), async ({ page }, info) => {
  await login(page, '   ', 'pwd');
  await expect(status(page)).toContainText('Welcome,');
  await snap(page, info);
});

test('TC-APP-008 — user name is displayed as text, not interpreted as HTML', tc({
  priority: 'P2', preconditions: PRE, objective: 'Output encoding of user input', data: '<b>qa</b>', bug: 'BUG-001',
  steps: 'Log in with markup as user name', expected: 'Markup is shown literally; no element is created',
}), async ({ page }, info) => {
  await login(page, '<b>qa</b>', 'pwd');
  await expect(status(page)).toContainText('Welcome,');
  await snap(page, info);
  await expect(status(page).locator('b')).toHaveCount(0);
});

test('TC-APP-009 — input IDs are dynamic', tc({
  priority: 'P1', preconditions: PRE, objective: 'Confirm IDs cannot be used as locators',
  steps: 'Read the ID; reload; compare', expected: 'IDs differ',
}), async ({ page }) => {
  const first = await userField(page).getAttribute('id');
  expect(first, 'field has an id').toBeTruthy();
  await page.reload();
  await expect(userField(page)).toHaveAttribute('id', /\S/);
  await expect(userField(page)).not.toHaveAttribute('id', first!);
});

test('TC-APP-010 — state transitions: invalid, valid, logout, valid again', tc({
  priority: 'P1', preconditions: PRE, objective: 'Session state is consistent across a full cycle', data: 'qa / wrong, then qa / pwd twice',
  steps: 'Fail a login; log in; log out; log in again', expected: 'Each step shows the matching status and button label',
}), async ({ page }) => {
  await login(page, 'qa', 'wrong');
  await expect(status(page)).toHaveText('Invalid username/password');
  await login(page, 'qa', 'pwd');
  await expect(status(page)).toHaveText('Welcome, qa!');
  await page.getByRole('button', { name: 'Log Out' }).click();
  await expect(status(page)).toHaveText('User logged out.');
  await login(page, 'qa2', 'pwd');
  await expect(status(page)).toHaveText('Welcome, qa2!');
});

test('TC-APP-011 — login with the keyboard only', tc({
  priority: 'P2', preconditions: PRE, objective: 'Keyboard operability (WCAG 2.1.1)', data: 'qa / pwd',
  steps: 'Focus user name; type; Tab; type; Tab; Enter', expected: 'Focus order is name, password, button; login succeeds',
}), async ({ page }) => {
  await userField(page).focus();
  await page.keyboard.type('qa');
  await page.keyboard.press('Tab');
  await expect(passField(page)).toBeFocused();
  await page.keyboard.type('pwd');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('button', { name: 'Log In' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(status(page)).toHaveText('Welcome, qa!');
});
