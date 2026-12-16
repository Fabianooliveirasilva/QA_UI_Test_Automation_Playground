import { test, expect, type FrameLocator, type Page } from '@playwright/test';
import { tc, snap } from '../../utils/case';
import { open } from '../../utils/navigation';

interface Upload { name: string; mimeType: string; bytes: number }

const uploader = (page: Page): FrameLocator => page.frameLocator('iframe[src="/static/upload.html"]');

/** Drops in-memory files on the upload area, as a real drag-and-drop would. */
async function drop(frame: FrameLocator, ...files: Upload[]): Promise<void> {
  await frame.locator('.upload-box').evaluate((box, list) => {
    const data = new DataTransfer();
    for (const { name, mimeType, bytes } of list) data.items.add(new File([new Uint8Array(bytes)], name, { type: mimeType }));
    for (const type of ['dragenter', 'dragover', 'drop']) {
      box.dispatchEvent(new DragEvent(type, { dataTransfer: data, bubbles: true, cancelable: true }));
    }
  }, files);
}

const txt = (name = 'sample.txt'): Upload => ({ name, mimeType: 'text/plain', bytes: 5 });

test.beforeEach(async ({ page }) => {
  await open(page, '/upload');
  await expect(uploader(page).getByText('Drag and drop your files here')).toBeVisible();
});

test('TC-UPL-001 — attach a file with Browse files', tc({
  priority: 'P0', objective: 'Upload via file chooser', data: 'sample.txt', steps: 'Click Browse files; choose the file', expected: 'File listed; "1 file(s) selected"',
}), async ({ page }, info) => {
  const frame = uploader(page);
  const chooser = page.waitForEvent('filechooser');
  await frame.getByText('Browse files').click();
  await (await chooser).setFiles({ name: 'sample.txt', mimeType: 'text/plain', buffer: Buffer.from('hello') });
  await expect(frame.getByText('sample.txt')).toBeVisible();
  await expect(frame.getByText('1 file(s) selected')).toBeVisible();
  await snap(page, info);
});

test('TC-UPL-002 — attach a file by drag and drop', tc({
  priority: 'P0', objective: 'Upload via drop', data: 'sample.txt', steps: 'Drop the file on the upload area', expected: 'File listed; "1 file(s) selected"',
}), async ({ page }, info) => {
  const frame = uploader(page);
  await drop(frame, txt());
  await expect(frame.getByText('sample.txt')).toBeVisible();
  await expect(frame.getByText('1 file(s) selected')).toBeVisible();
  await snap(page, info);
});

test('TC-UPL-003 — remove an attached file', tc({
  priority: 'P1', objective: 'Undo a selection', data: 'sample.txt', steps: 'Attach; click the remove icon', expected: 'File no longer listed',
}), async ({ page }) => {
  const frame = uploader(page);
  await drop(frame, txt());
  await frame.locator('.file-actions svg').click();
  await expect(frame.getByText('sample.txt')).toHaveCount(0);
});

test('TC-UPL-006 — attach several files at once', tc({
  priority: 'P1', objective: 'The chooser allows multiple files', data: 'a.txt, b.pdf',
  steps: 'Browse files; choose two files', expected: 'Both listed; "2 file(s) selected"',
}), async ({ page }) => {
  const frame = uploader(page);
  const chooser = page.waitForEvent('filechooser');
  await frame.getByText('Browse files').click();
  const fileChooser = await chooser;
  expect(fileChooser.isMultiple()).toBe(true);
  await fileChooser.setFiles([
    { name: 'a.txt', mimeType: 'text/plain', buffer: Buffer.from('a') },
    { name: 'b.pdf', mimeType: 'application/pdf', buffer: Buffer.from('%PDF-1.4') },
  ]);
  await expect(frame.locator('.file-item')).toHaveText(['a.txt', 'b.pdf']);
  await expect(frame.getByText('2 file(s) selected')).toBeVisible();
});

for (const { id, rule, file, bug } of [
  { id: 'TC-UPL-004', rule: 'an unsupported file type', file: { name: 'tool.exe', mimeType: 'application/x-msdownload', bytes: 10 }, bug: 'BUG-003' },
  { id: 'TC-UPL-005', rule: 'a file above 15MB', file: { name: 'big.pdf', mimeType: 'application/pdf', bytes: 16 * 1024 * 1024 }, bug: 'BUG-004' },
]) {
  test(`${id} — drag and drop rejects ${rule}`, tc({
    priority: 'P2', objective: `Enforce the on-screen rule for ${rule}`, data: `${file.name}, ${file.bytes} bytes`, bug,
    steps: 'Drop the invalid file, then a valid control file', expected: 'Only the control file is listed (page states: PDF, DOCX, PPTX, TXT, XLSX; 15MB)',
    notes: 'The control file dropped afterwards proves the first drop was already processed, so no fixed wait is needed.',
  }), async ({ page }, info) => {
    const frame = uploader(page);
    await drop(frame, file);
    await drop(frame, txt('control.txt'));
    await expect(frame.getByText('control.txt')).toBeVisible();
    await snap(page, info);
    await expect(frame.getByText(file.name)).toHaveCount(0);
  });
}
