# UI Testing Playground — QA Automation

End-to-end tests for [UI Testing Playground](http://uitestingplayground.com/), a public site of UI automation challenges, built with Playwright and TypeScript.

## Objectives
- Automate all 29 challenges with stable locators and condition-based synchronisation.
- Separate intentional challenge behaviour from real defects.
- Produce reproducible results and evidence.

## Tech stack
Playwright Test 1.66 · TypeScript · Node.js 26 · Chromium, Firefox, WebKit

## Testing strategy
Functional, UI-state, dynamic-behaviour, synchronisation and input-validation checks, plus one basic accessibility assertion and a navigation smoke test. See the [test plan](docs/test-plan.md).

## Project architecture
```text
tests/core/       17 classic challenges, one spec each
tests/extended/   12 further challenges, plus secure-context control tests
tests/smoke/      navigation
utils/            test-case metadata, hit-test helper, report generator
docs/             test plan, test cases, bug reports, execution report, evidence
```
No Page Object Model: most pages have one to three controls, so it would add indirection without reuse.

## Test scenarios
83 automated cases. Each carries its objective, data, steps and expected result in the spec; [docs/test-cases.md](docs/test-cases.md) is generated from them.

## Execution instructions
Requires Node.js 22.18 or newer.

```bash
npm ci
npx playwright install chromium firefox webkit
npm test              # Chromium
npm run test:cross    # Firefox and WebKit
npm run report        # open the HTML report of the last run
npm run typecheck
```

**A non-zero exit code is expected:** tests tagged `@known-bug` fail while the defects exist. To check only the rest: `npx playwright test --project=chromium --grep-invert @known-bug`.

To regenerate the Markdown reports and evidence:

```bash
RESULTS_FILE=results/chromium.json npm test
RESULTS_FILE=results/cross-browser.json npm run test:cross
npm run metrics
```

## Test results

| Browser | Planned | Executed | Passed | Failed | Skipped | Pass rate (of executed) |
|---|---|---|---|---|---|---|
| Chromium | 83 | 83 | 77 | 6 | 0 | 92.8% |
| Firefox | 83 | 80 | 75 | 5 | 3 | 93.8% |
| WebKit | 83 | 79 | 72 | 7 | 4 | 91.1% |

The WebKit failures include 2 intermittent navigation cancellations, not product defects. Details: [execution report](docs/execution-report.md).

## Bug reports
Five defects confirmed — [docs/bug-reports.md](docs/bug-reports.md):

| ID | Summary | Severity |
|---|---|---|
| BUG-005 | No valid HTTPS, so Geolocation and Clipboard do not work | High |
| BUG-003 | Upload accepts unsupported file types | Medium |
| BUG-004 | Upload accepts files over the stated limit | Medium |
| BUG-001 | User name rendered as HTML | Low |
| BUG-002 | Field without accessible name | Low |

## Evidence
Screenshots are in [docs/evidence/](docs/evidence/). Failed tests also keep video and trace under `test-results/` (not versioned).

## Known limitations
- The target is a live third-party site; results reflect one point in time.
- Clipboard and secure-context control tests run on Chromium only.
- Headless WebKit reports `screenX = 0`, so the *Click* challenge is skipped there.
- Permission refusal for geolocation is simulated by stubbing the browser API.
- Drag and drop is simulated with a `DataTransfer` event, not an OS-level drag.
- Headless only; no mobile viewports, visual regression, performance or security testing.
- Not every passing case has a screenshot; the rest rely on the assertion result in the HTML report.
