import { test, expect, type Page } from '@playwright/test';
import { tc, observe } from '../../utils/case';
import { open } from '../../utils/navigation';

/** Answers every native dialog with `reply` and returns the messages seen. */
function answerDialogs(page: Page, reply: (type: string) => { accept: boolean; text?: string }): string[] {
  const messages: string[] = [];
  page.on('dialog', async (dialog) => {
    messages.push(dialog.message());
    const { accept, text } = reply(dialog.type());
    await (accept ? dialog.accept(text) : dialog.dismiss());
  });
  return messages;
}

test.beforeEach(async ({ page }) => { await open(page, '/alerts'); });

test('TC-ALR-001 — alert is shown and closed', tc({
  priority: 'P0', objective: 'Handle a native alert', steps: 'Click Alert; accept', expected: 'Alert text starts "Today is a working day."',
}), async ({ page }, info) => {
  const messages = answerDialogs(page, () => ({ accept: true }));
  await page.locator('#alertButton').click();
  await expect.poll(() => messages.length).toBe(1);
  expect(messages[0]).toContain('Today is a working day.');
  observe(info, `Dialog: ${messages[0].replace('\n', ' ')}`);
});

for (const [id, accept, answer, priority] of [['TC-ALR-002', true, 'Yes', 'P0'], ['TC-ALR-003', false, 'No', 'P1']] as const) {
  test(`${id} — confirm ${accept ? 'accepted' : 'dismissed'} produces "${answer}"`, tc({
    priority, objective: 'Handle a confirm dialog and its delayed follow-up',
    steps: `Click Confirm; ${accept ? 'accept' : 'dismiss'}`, expected: `Follow-up alert "${answer}"`,
  }), async ({ page }) => {
    const messages = answerDialogs(page, (type) => ({ accept: type === 'alert' || accept }));
    await page.locator('#confirmButton').click();
    await expect.poll(() => messages[1]).toBe(answer);
  });
}

for (const [id, accept, text, expected, priority] of [
  ['TC-ALR-004', true, 'dogs', 'User value: dogs', 'P0'],
  ['TC-ALR-005', false, undefined, 'User value: no answer', 'P1'],
] as const) {
  test(`${id} — prompt ${accept ? 'answered' : 'dismissed'}`, tc({
    priority, objective: 'Handle a prompt dialog', data: text ?? 'dismiss',
    steps: 'Click Prompt; respond', expected: `Follow-up alert "${expected}"`,
  }), async ({ page }) => {
    const messages = answerDialogs(page, (type) => (type === 'prompt' ? { accept, text } : { accept: true }));
    await page.locator('#promptButton').click();
    await expect.poll(() => messages[1]).toBe(expected);
  });
}
