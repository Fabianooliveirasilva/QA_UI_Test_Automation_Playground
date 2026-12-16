# Test plan

**English** · [Português](pt-BR/test-plan.md) · [Español](es/test-plan.md)

## Scope
All 29 challenges linked from http://uitestingplayground.com/ plus a navigation smoke check.
Out of scope: security testing, load testing, full accessibility audit, visual regression, mobile viewports.

## Approach
- **Expected behaviour** comes from each page's *Scenario* text, on-screen rules and its client-side script.
- **Challenge cases (P0)** prove the automation problem the page poses is solved.
- **Characterisation cases** pin down intentional traps (ignored DOM clicks, covered fields) so they are not mistaken for defects.
- **Validation and edge cases** cover input handling where a page has inputs.

## Priorities
| Priority | Meaning |
|---|---|
| P0 | The challenge's stated goal |
| P1 | Important secondary behaviour |
| P2 | Validation, edge cases, diagnostics |
| P3 | Minor / accessibility |

## Automation rules
- Locators: role, label, placeholder, text; then stable CSS/ID. Generated IDs are never used.
- Waits are condition-based. One fixed wait (Progress Bar) exists only to prove that nothing happens.
- `retries: 0`, 4 workers, fresh context per test.
- Tests exposing a known defect carry a `fail` annotation (expected failure) and the `@known-bug` tag.
- CI (GitHub Actions) type-checks and runs the Chromium suite on every push and pull request.

## Entry and exit criteria
- **Entry:** target reachable.
- **Exit:** no unexpected result; identical failing set across repeated Chromium runs; every case executed or skipped with a written reason; every failure classified as defect, intentional behaviour, automation limitation or environment instability; reports generated from run results.

## Failure classification
A failing assertion against a page's own stated rule is logged as a defect only after it is reproduced and the cause is checked in the page's code or with a control test.

## Risks
| Risk | Handling |
|---|---|
| Public third-party site, no SLA | Low worker count; environment failures reported separately |
| 15 s built-in delays | Extended timeouts only on those cases |
| Random progress-bar speed | Overshoot recorded, not asserted as zero |
| Browser differences | Skips with stated reason |

Test cases: [test-cases.md](test-cases.md).
