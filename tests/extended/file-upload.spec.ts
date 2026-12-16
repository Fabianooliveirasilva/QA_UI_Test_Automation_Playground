import { test, expect, type FrameLocator } from '@playwright/test';
import { tc, snap } from '../../utils/case';

interface Upload { name: string; mimeType: string; bytes: number }

/** Drops an in-memory file on the upload area, as a real drag-and-drop would. */
async function drop(frame: FrameLocator, file: Upload): Promise<void> {
  await frame.locator('.upload-box').evaluate((box, { name, mimeType, bytes }) => {
    const data = new DataTransfer();
    data.items.add(new File([new Uint8Array(bytes)], name, { type: mimeType }));
    for (const type of ['dragenter', 'dragover', 'drop']) {
      box.dispatchEvent(new DragEvent(type, { dataTransfer: data, bubbles: true, cancelable: true }));
    }
  }, file);
}

const txt: Upload = { name: 'sample.txt', mimeType: 'text/plain', bytes: 5 };
let frame: FrameLocator;

test.beforeEach(async ({ page }) => {
  await page.goto('/upload');
  frame = page.frameLocator('iframe[src="/static/upload.html"]');
  await expect(frame.getByText('Drag and drop your files here')).toBeVisible();
});

test('TC-UPL-001 — attach a file with Browse files', tc({
  priority: 'P0', objective: 'Upload via file chooser', data: 'sample.txt', steps: 'Click Browse files; choose the file', expected: 'File listed; "1 file(s) selected"',
}), async ({ page }, info) => {
  const chooser = page.waitForEvent('filechooser');
  await frame.getByText('Browse files').click();
  await (await chooser).setFiles({ name: txt.name, mimeType: txt.mimeType, buffer: Buffer.from('hello') });
  await expect(frame.getByText('sample.txt')).toBeVisible();
  await expect(frame.getByText('1 file(s) selected')).toBeVisible();
  await snap(page, info);
});

test('TC-UPL-002 — attach a file by drag and drop', tc({
  priority: 'P0', objective: 'Upload via drop', data: 'sample.txt', steps: 'Drop the file on the upload area', expected: 'File listed; "1 file(s) selected"',
}), async ({ page }, info) => {
  await drop(frame, txt);
  await expect(frame.getByText('sample.txt')).toBeVisible();
  await expect(frame.getByText('1 file(s) selected')).toBeVisible();
  await snap(page, info);
});

test('TC-UPL-003 — remove an attached file', tc({
  priority: 'P1', objective: 'Undo a selection', data: 'sample.txt', steps: 'Attach; click the remove icon', expected: 'File no longer listed',
}), async () => {
  await drop(frame, txt);
  await frame.locator('.file-actions svg').click();
  await expect(frame.getByText('sample.txt')).toHaveCount(0);
});

for (const [id, title, file, bug] of [
  ['TC-UPL-004', 'unsupported type', { name: 'tool.exe', mimeType: 'application/x-msdownload', bytes: 10 }, 'BUG-003'],
  ['TC-UPL-005', 'file above 15MB', { name: 'big.pdf', mimeType: 'application/pdf', bytes: 16 * 1024 * 1024 }, 'BUG-004'],
] as const) {
  test(`${id} — drag and drop rejects an ${title === 'unsupported type' ? title : 'oversized file'}`, tc({
    priority: 'P2', objective: `Enforce the on-screen rule for ${title}`, data: `${file.name}, ${file.bytes} bytes`, bug,
    steps: 'Drop the file on the upload area', expected: 'File is not added (page states: PDF, DOCX, PPTX, TXT, XLSX; 15MB)',
  }), async ({ page }, info) => {
    await drop(frame, txt); // control: proves the drop handler is live
    await expect(frame.getByText(txt.name)).toBeVisible();
    await drop(frame, file);
    await page.waitForTimeout(1000); // asserting absence: give the app time to react
    await snap(page, info);
    await expect(frame.getByText(file.name)).toHaveCount(0);
  });
}
