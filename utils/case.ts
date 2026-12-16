import type { Page, TestDetails, TestInfo } from '@playwright/test';

export type Priority = 'P0' | 'P1' | 'P2' | 'P3';

export interface CaseSpec {
  priority: Priority;
  objective: string;
  steps: string;
  expected: string;
  preconditions?: string;
  data?: string;
  notes?: string;
  /** ID in docs/bug-reports.md when the case is expected to expose a real defect. */
  bug?: string;
}

/** Test-case metadata; utils/summarize-results.ts turns it into docs/test-cases.md. */
export function tc(spec: CaseSpec): TestDetails {
  const { priority, bug, ...fields } = spec;
  const annotation = Object.entries({
    preconditions: 'Challenge page reachable; fresh browser context.',
    data: '—',
    ...fields,
  }).map(([type, description]) => ({ type, description }));
  if (bug) {
    annotation.push({ type: 'bug', description: bug });
    // Expected failure: the run stays green while the defect exists and turns red once it is fixed.
    annotation.push({ type: 'fail', description: `Known defect ${bug}` });
  }
  return { tag: bug ? [`@${priority}`, '@known-bug'] : [`@${priority}`], annotation };
}

/** Screenshot attached to the report as evidence. */
export async function snap(page: Page, testInfo: TestInfo, name = 'result'): Promise<void> {
  await testInfo.attach(name, { body: await page.screenshot(), contentType: 'image/png' });
}

/** Records a measured value so it shows up as the actual result. */
export function observe(testInfo: TestInfo, description: string): void {
  testInfo.annotations.push({ type: 'actual', description });
}
