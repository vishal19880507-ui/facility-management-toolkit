# Testing and verification — v1.0.0
Release verification performed 29 December 2026.

## Results
| Check | Result |
| --- | --- |
| JavaScript syntax checks for core.js, app.js, sw.js | Passed |
| Node core unit tests | 12 passed |
| Node UI smoke tests using real app.js handlers and a simulated DOM | 3 passed |
| Full Chromium/Playwright end-to-end test | Not executed: browser launch failed because the executable was absent |
| Real visual/mobile review, download behavior and offline service worker verification | Pending actual browser run |

Core tests verify fixture validity, location-specific calculations, create/edit/delete, linked records, date order, inspection completion, backup schema and round-trip, CSV quoting and formula mitigation, due dates, blank state. UI smoke tests exercise real event handlers against simulated DOM and storage: navigation through every record module, add/edit/delete, search, location filter, storage writes, reset and demo load. These are actual JavaScript execution tests, not a visual browser test. No independent security audit.

## Reproduce (no dependency needed)
From the repository root with Node.js 18 or later:
```sh
node --check core.js
node --check app.js
node --check sw.js
node --test tests/core.test.cjs tests/ui-smoke.test.cjs
```

## Browser integration test (optional free development tool)
Install Node.js and run:
```sh
npm install --no-save --package-lock=false playwright
npx playwright install chromium
node tests/browser.test.cjs
```
If Chromium is already installed, set CHROMIUM_PATH to its executable and run the same test. Do not publish node_modules. The test starts a temporary local HTTP server, runs the dashboard/module workflows, records, persistence, filtering, CSV download, backup restore/rejection, linked deletion, mobile navigation and offline reload. The browser test is supplied but its passing status is not claimed until it actually runs.

## Manual acceptance checklist (before use)
- [ ] Open the app via localhost or GitHub Pages; check dashboard metrics and developer console.
- [ ] Create a unique site, then create/edit/delete one record in every module.
- [ ] Search, filter by status and location; compare budget totals with original figures.
- [ ] Create linked asset/maintenance and vendor/AMC; confirm linked deletion is blocked.
- [ ] Download filtered CSV; inspect exported rows in a spreadsheet.
- [ ] Download JSON; reload and restore. Reject a malformed file without losing data.
- [ ] Check mobile portrait, keyboard navigation, readable tables and form validation.
- [ ] Test offline reload after successful service worker registration, then reconnect.
- [ ] On GitHub Pages confirm actual deployment URL and page refresh.
- [ ] Review security/operating limitations and test a backup restore before relying on this toolkit.
