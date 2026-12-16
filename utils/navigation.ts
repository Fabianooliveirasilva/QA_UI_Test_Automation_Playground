import { expect, type Page, type Response } from '@playwright/test';

/** Marker used by the report generator to classify target-server errors. */
export const SERVER_ERROR = 'Target server answered';

/**
 * Navigates and fails fast when the target site returns an HTTP error.
 * page.goto() resolves on a 500 page, which would otherwise surface later as a misleading locator timeout.
 */
export async function open(page: Page, path: string): Promise<Response | null> {
  const response = await page.goto(path);
  if (response) expect(response.status(), `${SERVER_ERROR} HTTP ${response.status()} for ${path}`).toBeLessThan(400);
  return response;
}
