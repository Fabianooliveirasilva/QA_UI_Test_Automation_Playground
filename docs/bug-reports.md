# Bug reports

**English** · [Português](pt-BR/bug-reports.md) · [Español](es/bug-reports.md)

Target: http://uitestingplayground.com/ (a public automation-practice site). Intentional challenge behaviour is **not** reported here.

**Environment:** Ubuntu 22.04 · Playwright 1.66.0 · Chromium, Firefox and WebKit (headless).

| ID | Title | Page | Severity | Priority | Status |
|---|---|---|---|---|---|
| BUG-005 | No valid HTTPS: Geolocation and Clipboard challenges cannot be completed | /geolocation, /shadowdom | High | P1 | Open, reported upstream as [#18](https://github.com/Inflectra/ui-test-automation-playground/issues/18) |
| BUG-003 | Drag and drop accepts unsupported file types | /upload | Medium | P2 | Open, reported upstream as [#19](https://github.com/Inflectra/ui-test-automation-playground/issues/19) |
| BUG-004 | Drag and drop accepts files above the 15MB limit | /upload | Medium | P2 | Open, reported upstream as [#19](https://github.com/Inflectra/ui-test-automation-playground/issues/19) |
| BUG-001 | User name is rendered as HTML | /sampleapp | Low | P2 | Open, reported upstream as [#20](https://github.com/Inflectra/ui-test-automation-playground/issues/20) |
| BUG-002 | Content-editable field has no accessible name | /clearinput | Low | P3 | Open, reported upstream as [#21](https://github.com/Inflectra/ui-test-automation-playground/issues/21) |

---

## BUG-005 — No valid HTTPS: Geolocation and Clipboard challenges cannot be completed

- **Upstream issue:** [#18](https://github.com/Inflectra/ui-test-automation-playground/issues/18)

- **Affected pages:** Geo Location, Shadow DOM (deployment-level cause)
- **Description:** The site is served over plain HTTP. HTTPS presents a certificate issued for `*.azurewebsites.net`, not `uitestingplayground.com`. Browsers expose geolocation and the Clipboard API only in secure contexts.
- **Preconditions:** A current browser, default settings.
- **Steps (A):** 1. Open http://uitestingplayground.com/geolocation 2. Click *Request Location* and allow the permission.
- **Steps (B):** 1. Open http://uitestingplayground.com/shadowdom 2. Click the gear button, then the copy button.
- **Expected:** (A) Coordinates are shown, as the page scenario describes. (B) The GUID is copied to the clipboard.
- **Actual:** (A) "Location: unavailable". The browser error is "Only secure origins are allowed". (B) Page script error: `navigator.clipboard` is undefined; nothing is copied.
- **Severity — High:** the stated goal of two challenges is unreachable for every visitor. No data loss or security exposure was tested.
- **Evidence:** [TC-GEO-001](evidence/TC-GEO-001.png), [TC-SHD-002](evidence/TC-SHD-002.png). Control cases [TC-GEO-003](evidence/TC-GEO-003.png) and [TC-SHD-003](evidence/TC-SHD-003.png) pass when Chromium is forced to treat the origin as secure, which shows the page logic itself works.
- **Suggested fix:** bind a certificate for the custom domain and redirect HTTP to HTTPS.

## BUG-003 — Drag and drop accepts unsupported file types

- **Upstream issue:** [#19](https://github.com/Inflectra/ui-test-automation-playground/issues/19)

- **Affected page:** File Upload
- **Description:** The upload area states "Supported files: .PDF, .DOCX, .PPTX, .TXT, .XLSX". The drop handler adds any file.
- **Steps:** 1. Open /upload 2. Drag an `.exe` file onto the upload area.
- **Expected:** The file is rejected, ideally with a message.
- **Actual:** `tool.exe` is listed as attached.
- **Severity — Medium:** a stated validation rule is not enforced. Impact is limited here: the component only keeps the files in page state; no server upload was observed.
- **Evidence:** [TC-UPL-004](evidence/TC-UPL-004.png)
- **Note:** *Browse files* relies on the `accept` attribute, which only filters the OS dialog (code inspection, not tested).

## BUG-004 — Drag and drop accepts files above the 15MB limit

- **Upstream issue:** [#19](https://github.com/Inflectra/ui-test-automation-playground/issues/19)

- **Affected page:** File Upload
- **Description:** The upload area states "Limit 15MB per file". No size check is applied.
- **Steps:** 1. Open /upload 2. Drag a 16 MB `.pdf` onto the upload area.
- **Expected:** The file is rejected.
- **Actual:** `big.pdf` is listed as attached.
- **Severity — Medium:** same reasoning as BUG-003.
- **Evidence:** [TC-UPL-005](evidence/TC-UPL-005.png)

## BUG-001 — User name is rendered as HTML

- **Upstream issue:** [#20](https://github.com/Inflectra/ui-test-automation-playground/issues/20)

- **Affected page:** Sample App
- **Preconditions:** Logged out.
- **Steps:** 1. User name `<b>qa</b>`, password `pwd` 2. Click *Log In*.
- **Expected:** `Welcome, <b>qa</b>!` shown literally.
- **Actual:** "Welcome, **qa**!" — a `<b>` element is created (`innerHTML` with unescaped input).
- **Severity — Low:** self-injection only. The value is not stored, sent or taken from the URL, so no other user can be affected as far as observed. Only harmless markup was used.
- **Evidence:** [TC-APP-008](evidence/TC-APP-008.png)
- **Suggested fix:** use `textContent`.

## BUG-002 — Content-editable field has no accessible name

- **Upstream issue:** [#21](https://github.com/Inflectra/ui-test-automation-playground/issues/21)

- **Affected page:** Clear Input
- **Description:** `<label for="clearContentEditable">` points to a `div`, which is not a labelable element (WCAG 2.1, 4.1.2).
- **Steps:** 1. Open /clearinput 2. Inspect the accessibility properties of the last field.
- **Expected:** Name "Content Editable Div".
- **Actual:** Empty name.
- **Severity — Low:** affects assistive technology users on a practice page.
- **Evidence:** [TC-CLR-003](evidence/TC-CLR-003.png)
- **Suggested fix:** `role="textbox"` plus `aria-labelledby`.

---

## Observations (not logged as defects)

- Sample App accepts a whitespace-only user name. This matches the stated "non-empty" rule; trimming would be an improvement (`TC-APP-007`).
- Typos in page copy: "it's Name" (Text Input button), "It's class name" (Animated Button), "differnce" (Progress Bar), "successfull" (Sample App).
