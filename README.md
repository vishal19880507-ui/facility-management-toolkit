# Facility Management Toolkit
**Version 1.0.0 · by Vishal Tiwari · MIT License**

A lightweight, responsive, open-source facility operations toolkit for a single browser. Designed for small offices, factories, warehouses and facility professionals. No paid API, account, build step or external runtime dependency.

## Start
1. Download or clone this repository.
2. Open `index.html` in a modern browser. For reliable storage and offline caching, use a local web server instead:
   ```sh
   python3 -m http.server 8000
   ```
   Visit http://localhost:8000/ (keep the server running). No installation of Python packages is needed.
3. Explore the **fictional** demonstration records. In Data & settings, back up the demo if desired, then clear records and add your real locations. Never put proprietary information into the public repository.

## Features
- Dashboard: asset condition, complaints, upcoming and overdue work, monthly INR budget, site summaries.
- Assets: unique codes, status, purchase date, purchase value; linked preventive maintenance.
- Preventive maintenance: assignment, frequency, next due date; manual scheduling of next cycle.
- AMC: contract value, vendor, start/expiry dates and renewal status.
- Vendors, complaints and a six-item inspection checklist.
- Monthly budget and expense entries, compliance reminders, multiple locations.
- Record creation, editing, deletion, search, status/month filters, pagination, scoped CSV export.
- Browser localStorage, whole-workspace JSON backup/restore with validation, fictional sample records.
- Responsive desktop/mobile UI; service-worker cache for offline use after a successful HTTPS/localhost load.

## Documentation
- [User manual](docs/USER_MANUAL.md)
- [Deployment](docs/DEPLOYMENT.md)
- [Testing](docs/TESTING.md)
- [Contributing](CONTRIBUTING.md)
- [Security and limitations](SECURITY.md)
- [License](LICENSE)

## Architecture
Static HTML/CSS/JavaScript. `core.js` contains the data schemas, validation and computations; `app.js` handles UI, browser storage, exports and imports; `sw.js` caches app assets. Storage key: `fmt.workspace.v1`. Backup format: `{version:1,demo:boolean,data:{...}}`. Dates and current month use the device's local calendar. Currency is INR. CSV uses UTF-8 BOM and spreadsheet formula-prefix mitigation.

## Release scope
This is an initial **single-user local-data release**, not a secure enterprise CMMS, accounting system or audited statutory compliance solution. No authentication, multi-user synchronization, encryption at rest, reminders outside the open app, attachment storage, automated recurring schedules or legal compliance determination. See SECURITY.md before operational use. Browser storage can be cleared; export regular backups. Use fictional or non-sensitive data during evaluation.

## Repository
https://github.com/vishal19880507-ui/facility-management-toolkit

Copyright (c) 2026 Vishal Tiwari. Released under MIT. Contributions welcome.
