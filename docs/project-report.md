# Project report — from planning to delivery

**English** · [Português](pt-BR/project-report.md) · [Español](es/project-report.md)

This report records everything done in this project, in order, and the reason behind each decision. Measured numbers come from the runs described in the [execution report](execution-report.md).

## 1. Summary

| Item | Result |
|---|---|
| Target | http://uitestingplayground.com/ — 29 automation challenges |
| Automated test cases | 87 (Playwright + TypeScript) |
| Browsers | Chromium (main), Firefox and WebKit (regression) |
| Confirmed defects | 5 ([bug reports](bug-reports.md)) |
| Chromium stability | 3 full runs, identical results: 81 passed, 6 failed (all known defects) |
| Continuous integration | GitHub Actions; first run on commit `ac8cb89` passed |
| Languages | Documentation in English, Portuguese and Spanish |
| Defects reported upstream | 4 issues on the site's repository |
| Live report | [HTML report of the latest CI run](https://fabianooliveirasilva.github.io/QA_UI_Test_Automation_Playground/) |

## 2. How the work was organised

The work was split by AI model, as the project brief required:

| Phase | Model | Scope |
|---|---|---|
| 1. Research and architecture | Claude Opus | Environment, site reconnaissance, strategy, architecture — no code |
| 2. Implementation and execution | Claude Sonnet | Project setup, tests, runs, investigation, reports |
| 3. Review | Claude Opus | Gap analysis, hardening, CI |
| 4. Translation and this report | Claude Opus | Documentation in three languages |
| 5. Publishing | Claude Opus | Live report, defects reported upstream |

**Why:** planning and review benefit from the strongest reasoning model; implementation follows an approved plan and can run on a cheaper model. Phase 1 ended at a checkpoint: implementation started only after the plan was approved and the model was switched.

## 3. Phase 1 — Research and architecture

### 3.1 Environment

Checked: Ubuntu 22.04, Node.js 26, npm 11, Git 2.56, an empty project folder, cached Playwright browsers, no browser MCP server, no custom agents.

### 3.2 Site reconnaissance

The HTML and inline JavaScript of every page were downloaded and read.

**Why:** no browser MCP was installed. Reading the source is cheaper than installing one, and more precise: it shows the logic each challenge uses (for example, the *Click* page ignores clicks with `screenX = 0`), so expected behaviour was based on facts, not guesses.

Findings:
- The site has **29 challenges**, not the 17 listed in the brief. (The first count said 28; it was corrected during implementation.)
- Each page has a *Scenario* section that states the expected behaviour. This became the source of expected results.
- Several behaviours that look like bugs are intentional traps (dynamic IDs, overlays, fields that erase themselves). They had to be told apart from real defects.
- Defect candidates were noted from the code, to be confirmed in a browser later: unescaped HTML in Sample App, and a label pointing at a `div`.

### 3.3 Architecture decisions

| Decision | Reason |
|---|---|
| Playwright Test + TypeScript | Required by the brief; built-in auto-waiting, tracing and reporting |
| No custom agents | The roles (architect, engineer, analyst, reporter) are sequential and share context; separate agents would repeat work |
| No Playwright MCP install | Reconnaissance was done; Playwright's trace viewer covers failure investigation |
| No Page Object Model | Most pages have one to three controls, so page objects would add indirection without reuse |
| One spec file per challenge (`core`, `extended`, `smoke`) | Mirrors the site, easy to find; `core` holds the 17 challenges from the brief |
| No accessibility library (axe) | Out of scope for a full audit; the one real accessibility issue is covered by a direct assertion |
| Scope: all 29 challenges | Approved by the project owner; the 12 extra pages cost little to test |

## 4. Phase 2 — Implementation and execution

### 4.1 Setup

- Dependencies: `@playwright/test`, `typescript` (type-checking only), `@types/node`. Nothing else.
- Playwright 1.66 required newer browser builds than the cached ones, so Chromium, Firefox and WebKit were downloaded.
- The File Upload page is a React app inside an iframe, so its DOM was inspected in a real browser before writing tests.

### 4.2 Design of the tests

| Decision | Reason |
|---|---|
| Test-case metadata (objective, data, steps, expected result) lives in each test | One source of truth; `docs/test-cases.md` is generated from it and cannot drift from the code |
| Locators: role → label → placeholder → text → stable CSS | Matches how users find elements; generated IDs are never used |
| Condition-based waits | Fixed sleeps are slow and flaky; the only fixed wait proves that a value does *not* change for 1.5 s |
| `retries: 0` | Retries hide instability; every failure must be explained |
| 4 parallel workers | The target is a free public site; keep the load low |
| Characterisation tests | Pin down intentional traps (e.g. a DOM click is ignored) so they are documented as intentional, not reported as bugs |
| Screenshots attached as evidence; video and trace kept on failure | Every result can be checked visually or replayed |
| Metrics computed from Playwright's JSON | Numbers in reports are never typed by hand |

### 4.3 Results and investigation

The first run of the 17 core challenges passed 38 of 39 tests. The failure confirmed the Sample App defect (BUG-001).

The extended challenges produced nine failures. Each one was investigated before being classified:

| Failure | Investigation | Classification |
|---|---|---|
| Upload accepts `.exe` and 16 MB files | Read the upload component's code: the drop handler has no type or size check | Defects BUG-003, BUG-004 |
| Content-editable field has no accessible name | The `<label for>` targets a `div`, which cannot be labelled | Defect BUG-002 |
| Geolocation shows "unavailable"; copy to clipboard fails | Browser probe: `isSecureContext` is false and the error is "Only secure origins are allowed". HTTPS presents a certificate for `*.azurewebsites.net` | Defect BUG-005 (deployment) |
| *Scroll to Click* final text | The page shows "All buttons clicked!" — the test's expectation was wrong | Test fixed |
| Navigation count 28 vs 29 | The miscount from phase 1 | Test fixed |

**BUG-005 needed proof that the page logic was fine and only the insecure origin was the problem.** Two control tests run the same pages with Chromium told to treat the origin as secure; both pass. (The headless shell ignores that flag, so the control tests use the full Chromium build.)

### 4.4 Cross-browser regression

| Observation | Investigation | Decision |
|---|---|---|
| *Click* fails on WebKit | A probe showed headless WebKit sends `screenX = 0`, which the page rejects by design | Skipped on WebKit with the reason; a limitation of the automation, not a product defect |
| Occasional "Operation was cancelled" on WebKit navigation | Reproduced outside the suite: 2 of 160 navigations with 4 parallel browsers, 0 of 60 one at a time | Environment instability; counted as failed, not retried |
| Clipboard tests | Playwright grants clipboard permissions only in Chromium | Skipped outside Chromium with the reason |

### 4.5 Severity choices

| Bug | Severity | Reason |
|---|---|---|
| BUG-005 | High | Two challenges cannot be completed by any visitor |
| BUG-003, BUG-004 | Medium | A rule stated on screen is not enforced; files stay in the page and no upload to a server was observed |
| BUG-001 | Low | The injected markup is only shown to the user who typed it; nothing is stored or shared |
| BUG-002 | Low | Affects assistive technology on a practice page |

A whitespace-only user name is accepted. It was **not** logged as a defect, because the page only requires a "non-empty" name; it is noted as an improvement.

### 4.6 Version control

The folder was already a Git repository with the owner's first commit and a GitHub remote. Nothing was committed until the owner asked. Pushing over HTTPS failed because the environment had an invalid GitHub token; the owner's SSH key worked, and the owner then switched the remote to SSH.

## 5. Phase 3 — Review

Each page's scenario was compared again with the tests, and each spec was reread.

### 5.1 Coverage gaps closed

| Gap | Added |
|---|---|
| CSS Selectors asks for `:visible`/`:hidden`, which were not used | The test now filters with `:visible` |
| Select asks to add **and remove** options | Clearing the selection and the overall status are checked |
| Upload accepts several files | TC-UPL-006 |
| Sample App had no full state cycle or keyboard-only use | TC-APP-010, TC-APP-011 |
| Load Delay did not measure the delay | Time to a usable page is recorded |
| Resources page untested | TC-NAV-003 |

### 5.2 Hardening

| Change | Reason |
|---|---|
| Known-defect tests carry a `fail` annotation | Before, the suite always exited with an error, which makes CI useless. Now a run is green while only known defects fail, the defects still count as failed in the reports, and a fixed defect shows up as an unexpected pass |
| Every navigation checks the HTTP status | During the review a WebKit test waited 90 s for a button: the trace showed the server had answered **HTTP 500**. `page.goto()` does not fail on 500, so the real cause was hidden. Now a server error fails at once with a clear message, and the report classifies it automatically |
| Upload rejection tests drop a control file after the invalid one | Replaces a fixed 1 s wait: when the control file appears, the invalid one has already been processed |
| Hidden Layers checks what covers the button | Replaces a check on the text of a Playwright error message |
| The stability table is computed from repeated runs | Removes hand-written numbers from a generated report |
| GitHub Actions workflow (type-check + Chromium) and a minimum Node version | Anyone can reproduce the results; verified with a clean install of the tracked files |

All runs were repeated after the last code change so that the reports describe the final code.

## 6. Phase 4 — Translation

- README, test plan, bug reports and this report were translated into Portuguese and Spanish.
- The test cases and the execution report are generated in all three languages. The translations of the 87 test cases are kept in `utils/i18n/`, and the generator refuses to run if any case is missing a translation, so the languages cannot drift apart.
- Error messages from Playwright and page texts (for example "Invalid username/password") are kept in their original form, because they are evidence.

## 7. Phase 5 — Publishing

| Action | Reason |
|---|---|
| The CI publishes the Playwright HTML report to GitHub Pages on every push to `main`, also when the run fails | Reviewers can open the results, screenshots and traces without installing anything; a failed run is when the report matters most |
| The defects were reported on the site's GitHub repository: [#18](https://github.com/Inflectra/ui-test-automation-playground/issues/18) (BUG-005), [#19](https://github.com/Inflectra/ui-test-automation-playground/issues/19) (BUG-003 + BUG-004), [#20](https://github.com/Inflectra/ui-test-automation-playground/issues/20) (BUG-001), [#21](https://github.com/Inflectra/ui-test-automation-playground/issues/21) (BUG-002) | Reporting closes the QA loop. Existing issues were searched first: #10 (2022) had covered the clipboard error, with "use HTTPS" as the answer; the new issue links to it and adds the new evidence (invalid certificate, geolocation affected). BUG-003 and BUG-004 share one issue because they share code and fix |

## 8. Final results

| Browser | Executed | Passed | Failed | Skipped |
|---|---|---|---|---|
| Chromium | 87 | 81 | 6 | 0 |
| Firefox | 84 | 79 | 5 | 3 |
| WebKit | 83 | 76 | 7 | 4 |

All failures on Chromium and Firefox are the known defects. WebKit adds two navigation cancellations (environment).

## 9. Not done, and limitations

- The site's repository looks rarely maintained (its other open issues are automated dependency updates), so the reported issues may not get an answer.
- No security, load, visual-regression or mobile-viewport testing (out of scope).
- Drag and drop and geolocation refusal are simulated, not driven through the operating system.
- The root cause of the WebKit navigation cancellations was not found.
- The target is a live site; the results describe one point in time.
