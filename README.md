# UI Testing Playground — QA Automation

**English** · [Português](README.pt-BR.md) · [Español](README.es.md)

[![Playwright tests](https://github.com/Fabianooliveirasilva/QA_UI_Test_Automation_Playground/actions/workflows/playwright.yml/badge.svg)](https://github.com/Fabianooliveirasilva/QA_UI_Test_Automation_Playground/actions/workflows/playwright.yml)

End-to-end tests for [UI Testing Playground](http://uitestingplayground.com/), a public site of UI automation challenges, built with Playwright and TypeScript.

## Objectives
- Automate all 29 challenges with stable locators and condition-based synchronisation.
- Separate intentional challenge behaviour from real defects.
- Produce reproducible results and evidence.

## Tech stack
Playwright Test 1.66 · TypeScript · Node.js (22.18+) · Chromium, Firefox, WebKit · GitHub Actions

## Testing strategy
Functional, UI-state, dynamic-behaviour, synchronisation, state-transition and input-validation checks, keyboard-only operation, one accessible-name check and a navigation smoke test.

- **Known defects are expected failures.** Each test that exposes a defect is annotated `fail`: it is reported as failed in the metrics, but does not turn the run red. If the defect is fixed, the run fails with an *unexpected pass* so the test can be updated.
- **No retries.** Instability is reported, not hidden.
- **Every failure is classified** as defect, automation limitation or environment instability. Each navigation checks the HTTP status, so a server error is never mistaken for a locator problem. See the [test plan](docs/test-plan.md).

## Project architecture
```text
tests/core/       17 classic challenges, one spec each
tests/extended/   12 further challenges, plus secure-context control tests
tests/smoke/      navigation
utils/            test-case metadata, status-checked navigation, hit-test helper, report generator
utils/i18n/       test-case translations (pt-BR, es)
.github/          CI workflow (Chromium on every push)
docs/             test plan, test cases, bug reports, execution report, project report, evidence
docs/pt-BR/       Portuguese versions · docs/es/ Spanish versions
```
No Page Object Model: most pages have one to three controls, so it would add indirection without reuse.

## Test scenarios
87 automated cases. Each carries its objective, data, steps and expected result in the spec; [docs/test-cases.md](docs/test-cases.md) is generated from them.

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

The run exits with code 0 while the known defects remain; their tests appear with a ✘ in the list output and as *expected failures* in the HTML report. Filter them with `--grep @known-bug` or `--grep-invert @known-bug`.

To regenerate the Markdown reports and evidence:

```bash
RESULTS_FILE=results/chromium-run1.json npm test   # optional repeats, compared for stability
RESULTS_FILE=results/chromium.json npm test
RESULTS_FILE=results/cross-browser.json npm run test:cross
npm run metrics
```

## Test results

**Live report:** the HTML report of the latest CI run (Chromium) is published at [https://fabianooliveirasilva.github.io/QA_UI_Test_Automation_Playground/](https://fabianooliveirasilva.github.io/QA_UI_Test_Automation_Playground/), with screenshots and traces of every failure.


| Browser | Planned | Executed | Passed | Failed | Skipped | Pass rate (of executed) |
|---|---|---|---|---|---|---|
| Chromium | 87 | 87 | 81 | 6 | 0 | 93.1% |
| Firefox | 87 | 84 | 79 | 5 | 3 | 94.0% |
| WebKit | 87 | 83 | 76 | 7 | 4 | 91.6% |

All failures on Chromium and Firefox are the known defects below. WebKit adds 2 intermittent navigation cancellations (environment, not product). Three full Chromium runs produced an identical failing set. Details: [execution report](docs/execution-report.md).

## Bug reports
Five defects confirmed — [docs/bug-reports.md](docs/bug-reports.md):

| ID | Summary | Severity |
|---|---|---|
| BUG-005 | No valid HTTPS, so Geolocation and Clipboard do not work | High |
| BUG-003 | Upload accepts unsupported file types | Medium |
| BUG-004 | Upload accepts files over the stated limit | Medium |
| BUG-001 | User name rendered as HTML | Low |
| BUG-002 | Field without accessible name | Low |

## Project report
The full story of the project, from planning to review, with the reason for each decision: [docs/project-report.md](docs/project-report.md).

## Evidence
Screenshots are in [docs/evidence/](docs/evidence/). Failed tests also keep video and trace under `test-results/` (not versioned).

## Known limitations
- The target is a live third-party site; results reflect one point in time. It occasionally answers HTTP 500, which the suite reports as an environment error.
- Clipboard and secure-context control tests run on Chromium only.
- Headless WebKit reports `screenX = 0`, so the *Click* challenge is skipped there.
- Permission refusal for geolocation is simulated by stubbing the browser API.
- Drag and drop is simulated with a `DataTransfer` event, not an OS-level drag.
- Headless only; no mobile viewports, visual regression, performance or security testing.
- Not every passing case has a screenshot; the rest rely on the assertion result in the HTML report.
